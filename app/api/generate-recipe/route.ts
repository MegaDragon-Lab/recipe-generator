import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';

export const runtime = 'edge';

interface RecetaRequest {
  ingredientes: string[];
  utensilios: string[];
  duracion: string;
  dificultad: string;
  numPersonas: number;
}

export async function POST(request: NextRequest) {
  try {
    const body: RecetaRequest = await request.json();
    const { ingredientes, utensilios, duracion, dificultad, numPersonas } = body;

    // Validaciones
    if (!ingredientes || ingredientes.length === 0) {
      return NextResponse.json(
        { error: 'Debes proporcionar al menos un ingrediente' },
        { status: 400 }
      );
    }

    if (!utensilios || utensilios.length === 0) {
      return NextResponse.json(
        { error: 'Debes seleccionar al menos un utensilio' },
        { status: 400 }
      );
    }

    // Verificar variables de entorno
    const apiKey = process.env.GROQ_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API Key no configurada. Por favor configura GROQ_API_KEY en las variables de entorno de Vercel.' },
        { status: 500 }
      );
    }

    // Inicializar cliente Groq
    const groq = new Groq({
      apiKey: apiKey,
    });

    const prompt = `Crea una receta detallada en español con estas características:

Ingredientes disponibles: ${ingredientes.join(', ')}
Utensilios disponibles: ${utensilios.join(', ')}
Tiempo máximo: ${duracion} minutos
Dificultad deseada: ${dificultad}
Número de personas: ${numPersonas}

Por favor, responde ÚNICAMENTE con un objeto JSON válido (sin markdown, sin \`\`\`json) con esta estructura exacta:

{
  "nombre": "Nombre de la receta",
  "descripcion": "Breve descripción del plato",
  "tiempoTotal": "X minutos",
  "dificultad": "fácil|media|difícil",
  "porciones": ${numPersonas},
  "caloriasPorPersona": 450,
  "utensiliosNecesarios": ["utensilio1", "utensilio2"],
  "ingredientesNecesarios": [
    {
      "nombre": "ingrediente",
      "cantidad": "200g"
    }
  ],
  "pasos": [
    {
      "numero": 1,
      "titulo": "Preparación",
      "descripcion": "Descripción detallada del paso",
      "tiempo": "5 min"
    }
  ],
  "consejos": ["Consejo 1", "Consejo 2"]
}

IMPORTANTE: 
- Usa SOLO los ingredientes de la lista proporcionada o ingredientes básicos comunes (sal, pimienta, aceite, agua)
- Usa SOLO los utensilios disponibles
- Respeta el tiempo máximo indicado
- Adapta la complejidad a la dificultad solicitada
- Las cantidades de ingredientes deben ser para ${numPersonas} ${numPersonas === 1 ? 'persona' : 'personas'}
- Calcula aproximadamente las calorías por persona basándote en los ingredientes utilizados
- El campo "caloriasPorPersona" debe ser un número entero aproximado
- NO incluyas \`\`\`json ni ningún texto adicional, solo el objeto JSON`;

    // Llamada a Groq API
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'Eres un chef experto que crea recetas personalizadas. Siempre respondes en formato JSON válido, sin markdown ni texto adicional.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      model: 'llama-3.3-70b-versatile', // Modelo de Groq optimizado
      temperature: 0.7,
      max_tokens: 2000,
    });

    const respuesta = completion.choices[0]?.message?.content;

    if (!respuesta) {
      throw new Error('No se recibió respuesta del modelo');
    }

    // Limpiar la respuesta y parsear JSON
    let receta;
    try {
      const textoLimpio = respuesta
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();
      
      receta = JSON.parse(textoLimpio);
    } catch (parseError) {
      console.error('Error parseando JSON:', respuesta);
      throw new Error('La respuesta del modelo no es un JSON válido');
    }

    return NextResponse.json({ receta });

  } catch (error: any) {
    console.error('Error generando receta:', error);
    
    return NextResponse.json(
      { 
        error: 'Error generando la receta',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
