'use client';

import { useState } from 'react';

const INGREDIENTES_COMUNES = [
  // Proteínas
  'Pollo', 'Ternera', 'Cerdo', 'Cordero', 'Pavo', 'Conejo',
  'Pescado blanco', 'Salmón', 'Atún', 'Bacalao', 'Merluza',
  'Gambas', 'Langostinos', 'Calamares', 'Mejillones', 'Almejas',
  'Huevos', 'Tofu', 'Tempeh', 'Seitan',
  // Lácteos
  'Leche', 'Nata', 'Yogur', 'Queso', 'Queso rallado', 'Queso fresco',
  'Mantequilla', 'Mozzarella', 'Parmesano', 'Queso de cabra',
  // Cereales y legumbres
  'Arroz', 'Arroz integral', 'Quinoa', 'Cuscús', 'Bulgur',
  'Pasta', 'Fideos', 'Tallarines', 'Macarrones', 'Espaguetis',
  'Pan', 'Pan rallado', 'Harina', 'Harina integral',
  'Lentejas', 'Garbanzos', 'Alubias', 'Judías negras',
  // Verduras
  'Tomate', 'Tomate cherry', 'Tomate triturado', 'Cebolla', 'Cebolleta',
  'Ajo', 'Puerro', 'Pimiento rojo', 'Pimiento verde', 'Pimiento amarillo',
  'Zanahoria', 'Calabacín', 'Calabaza', 'Berenjena',
  'Espinacas', 'Acelgas', 'Kale', 'Lechuga', 'Rúcula', 'Canónigos',
  'Champiñones', 'Setas', 'Brócoli', 'Coliflor', 'Col', 'Repollo',
  'Judías verdes', 'Guisantes', 'Espárragos', 'Alcachofas',
  'Pepino', 'Rábanos', 'Apio', 'Jengibre',
  // Tubérculos
  'Patatas', 'Boniato', 'Batata', 'Yuca',
  // Frutas
  'Limón', 'Lima', 'Naranja', 'Manzana', 'Pera', 'Plátano',
  'Aguacate', 'Tomate', 'Mango', 'Piña',
  // Frutos secos y semillas
  'Almendras', 'Nueces', 'Piñones', 'Anacardos', 'Cacahuetes',
  'Semillas de sésamo', 'Semillas de chía', 'Semillas de girasol',
  // Condimentos y especias
  'Aceite de oliva', 'Aceite de girasol', 'Aceite de coco',
  'Sal', 'Pimienta negra', 'Pimienta blanca', 'Pimentón',
  'Azúcar', 'Miel', 'Vinagre', 'Vinagre balsámico', 'Salsa de soja',
  'Perejil', 'Cilantro', 'Albahaca', 'Orégano', 'Tomillo', 'Romero',
  'Laurel', 'Curry', 'Comino', 'Cúrcuma', 'Paprika', 'Canela',
  'Nuez moscada', 'Mostaza', 'Mayonesa', 'Ketchup',
  // Otros
  'Caldo de pollo', 'Caldo de verduras', 'Vino blanco', 'Vino tinto',
  'Cerveza', 'Leche de coco', 'Coco rallado'
];

const UTENSILIOS = [
  { id: 'sarten', nombre: 'Sartén', icon: '🍳' },
  { id: 'olla', nombre: 'Olla normal', icon: '🍲' },
  { id: 'olla-express', nombre: 'Olla express', icon: '⚡' },
  { id: 'horno', nombre: 'Horno', icon: '🔥' },
  { id: 'microondas', nombre: 'Microondas', icon: '📻' },
  { id: 'thermomix', nombre: 'Thermomix', icon: '🤖' },
  { id: 'air-fryer', nombre: 'Air Fryer', icon: '💨' },
  { id: 'batidora', nombre: 'Batidora', icon: '🔄' },
  { id: 'plancha', nombre: 'Plancha', icon: '▭' }
];

interface Receta {
  nombre: string;
  descripcion: string;
  tiempoTotal: string;
  dificultad: string;
  porciones: number;
  caloriasPorPersona: number;
  utensiliosNecesarios: string[];
  ingredientesNecesarios: Array<{ nombre: string; cantidad: string }>;
  pasos: Array<{ numero: number; titulo: string; descripcion: string; tiempo: string }>;
  consejos: string[];
}

export default function Home() {
  const [ingredientes, setIngredientes] = useState<string[]>([]);
  const [nuevoIngrediente, setNuevoIngrediente] = useState('');
  const [utensiliosSeleccionados, setUtensiliosSeleccionados] = useState<string[]>([]);
  const [duracion, setDuracion] = useState('30');
  const [dificultad, setDificultad] = useState('media');
  const [numPersonas, setNumPersonas] = useState(2);
  const [receta, setReceta] = useState<Receta | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mostrarSugerencias, setMostrarSugerencias] = useState(false);

  const agregarIngrediente = (ing?: string) => {
    const ingrediente = ing || nuevoIngrediente.trim();
    if (ingrediente && !ingredientes.includes(ingrediente)) {
      setIngredientes([...ingredientes, ingrediente]);
      setNuevoIngrediente('');
      setMostrarSugerencias(false);
    }
  };

  const eliminarIngrediente = (ing: string) => {
    setIngredientes(ingredientes.filter(i => i !== ing));
  };

  const toggleUtensilio = (nombre: string) => {
    if (utensiliosSeleccionados.includes(nombre)) {
      setUtensiliosSeleccionados(utensiliosSeleccionados.filter(u => u !== nombre));
    } else {
      setUtensiliosSeleccionados([...utensiliosSeleccionados, nombre]);
    }
  };

  const generarReceta = async () => {
    if (ingredientes.length === 0) {
      setError('Debes seleccionar al menos un ingrediente');
      return;
    }
    if (utensiliosSeleccionados.length === 0) {
      setError('Debes seleccionar al menos un utensilio');
      return;
    }

    setError('');
    setLoading(true);
    setReceta(null);

    try {
      const response = await fetch('/api/generate-recipe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ingredientes,
          utensilios: utensiliosSeleccionados,
          duracion,
          dificultad,
          numPersonas,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error generando la receta');
      }

      setReceta(data.receta);
    } catch (err: any) {
      setError(err.message || 'Error al generar la receta');
    } finally {
      setLoading(false);
    }
  };

  const sugerenciasFiltradas = INGREDIENTES_COMUNES.filter(
    ing => 
      ing.toLowerCase().includes(nuevoIngrediente.toLowerCase()) &&
      !ingredientes.includes(ing)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="gradient-bg text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center flex items-center justify-center gap-3">
            <span className="text-5xl">👨‍🍳</span>
            Generador de Recetas IA
          </h1>
          <p className="text-center mt-2 text-purple-100">
            Crea recetas personalizadas con tus ingredientes y utensilios
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Panel de Configuración */}
          <div className="space-y-6">
            {/* Ingredientes */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                <span>🥘</span> Ingredientes Disponibles
              </h2>
              
              <div className="relative mb-4">
                <input
                  type="text"
                  value={nuevoIngrediente}
                  onChange={(e) => {
                    setNuevoIngrediente(e.target.value);
                    setMostrarSugerencias(true);
                  }}
                  onKeyPress={(e) => e.key === 'Enter' && agregarIngrediente()}
                  onFocus={() => setMostrarSugerencias(true)}
                  placeholder="Escribe o selecciona ingredientes..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition"
                />
                
                {mostrarSugerencias && nuevoIngrediente && sugerenciasFiltradas.length > 0 && (
                  <div className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    {sugerenciasFiltradas.map((ing) => (
                      <button
                        key={ing}
                        onClick={() => agregarIngrediente(ing)}
                        className="w-full text-left px-4 py-2 hover:bg-purple-50 transition"
                      >
                        {ing}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {INGREDIENTES_COMUNES.slice(0, 24).map((ing) => (
                  <button
                    key={ing}
                    onClick={() => agregarIngrediente(ing)}
                    disabled={ingredientes.includes(ing)}
                    className={`px-3 py-1 rounded-full text-sm transition ${
                      ingredientes.includes(ing)
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                    }`}
                  >
                    {ing}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {ingredientes.map((ing) => (
                  <span
                    key={ing}
                    className="ingredient-tag inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full shadow-md"
                  >
                    {ing}
                    <button
                      onClick={() => eliminarIngrediente(ing)}
                      className="hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Utensilios */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                <span>🍴</span> Utensilios Disponibles
              </h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {UTENSILIOS.map((ut) => (
                  <button
                    key={ut.id}
                    onClick={() => toggleUtensilio(ut.nombre)}
                    className={`p-4 rounded-lg border-2 transition transform hover:scale-105 ${
                      utensiliosSeleccionados.includes(ut.nombre)
                        ? 'border-purple-500 bg-purple-50 shadow-md'
                        : 'border-gray-300 bg-white hover:border-purple-300'
                    }`}
                  >
                    <div className="text-3xl mb-2">{ut.icon}</div>
                    <div className="text-sm font-medium text-gray-700">{ut.nombre}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Preferencias */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                <span>⚙️</span> Preferencias
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Número de personas: {numPersonas}
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setNumPersonas(Math.max(1, numPersonas - 1))}
                      className="w-10 h-10 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg font-bold transition"
                    >
                      -
                    </button>
                    <div className="flex-grow text-center">
                      <span className="text-3xl font-bold text-purple-600">{numPersonas}</span>
                      <span className="text-sm text-gray-500 ml-2">
                        {numPersonas === 1 ? 'persona' : 'personas'}
                      </span>
                    </div>
                    <button
                      onClick={() => setNumPersonas(Math.min(12, numPersonas + 1))}
                      className="w-10 h-10 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg font-bold transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duración máxima: {duracion} minutos
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="120"
                    step="10"
                    value={duracion}
                    onChange={(e) => setDuracion(e.target.value)}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>10 min</span>
                    <span>120 min</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dificultad
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['fácil', 'media', 'difícil'].map((diff) => (
                      <button
                        key={diff}
                        onClick={() => setDificultad(diff)}
                        className={`py-2 rounded-lg font-medium transition ${
                          dificultad === diff
                            ? 'bg-purple-500 text-white shadow-md'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {diff.charAt(0).toUpperCase() + diff.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Botón Generar */}
            <button
              onClick={generarReceta}
              disabled={loading}
              className="w-full gradient-bg text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? (
                <span className="loading-dots">Generando receta</span>
              ) : (
                <>✨ Generar Receta con IA</>
              )}
            </button>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            )}
          </div>

          {/* Panel de Receta */}
          <div className="lg:sticky lg:top-8 h-fit">
            {receta ? (
              <div className="bg-white rounded-xl shadow-md p-6 space-y-6">
                <div className="border-b pb-4">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">{receta.nombre}</h2>
                  <p className="text-gray-600">{receta.descripcion}</p>
                  
                  <div className="flex flex-wrap gap-4 mt-4 text-sm">
                    <span className="flex items-center gap-1 text-purple-600">
                      <span>⏱️</span> {receta.tiempoTotal}
                    </span>
                    <span className="flex items-center gap-1 text-purple-600">
                      <span>👥</span> {receta.porciones} porciones
                    </span>
                    <span className="flex items-center gap-1 text-purple-600">
                      <span>📊</span> {receta.dificultad}
                    </span>
                    <span className="flex items-center gap-1 text-orange-600 font-semibold">
                      <span>🔥</span> ~{receta.caloriasPorPersona} kcal/persona
                    </span>
                  </div>
                </div>

                {/* Ingredientes Necesarios */}
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">📝 Ingredientes</h3>
                  <ul className="space-y-2">
                    {receta.ingredientesNecesarios.map((ing, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-purple-500 mt-1">•</span>
                        <span className="text-gray-700">
                          <span className="font-medium">{ing.cantidad}</span> de {ing.nombre}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pasos */}
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">👨‍🍳 Preparación</h3>
                  <div className="space-y-4">
                    {receta.pasos.map((paso) => (
                      <div key={paso.numero} className="recipe-step bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">
                            {paso.numero}
                          </span>
                          <div className="flex-grow">
                            <h4 className="font-semibold text-gray-800 mb-1">{paso.titulo}</h4>
                            <p className="text-gray-600 text-sm mb-2">{paso.descripcion}</p>
                            <span className="text-xs text-purple-600 font-medium">⏱️ {paso.tiempo}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Consejos */}
                {receta.consejos && receta.consejos.length > 0 && (
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2 text-yellow-800 flex items-center gap-2">
                      <span>💡</span> Consejos del Chef
                    </h3>
                    <ul className="space-y-1 text-sm text-yellow-900">
                      {receta.consejos.map((consejo, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1">•</span>
                          <span>{consejo}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  ¡Tu receta aparecerá aquí!
                </h3>
                <p className="text-gray-600">
                  Selecciona tus ingredientes y utensilios, luego genera tu receta personalizada
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 bg-gray-100 text-center text-gray-600 text-sm">
        <p>Powered by Groq AI 🚀 | Generador de Recetas Inteligente</p>
      </footer>
    </div>
  );
}
