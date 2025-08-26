const recipes = [
    // === PIEL (5 recetas) ===
    {
        id: 1,
        category: "skin",
        title: "✨ Mascarilla de Miel y Avena",
        emoji: "🌸",
        ingredients: ["2 cucharadas avena molida", "1 cucharada miel cruda", "1 cucharadita yogur", "5 gotas lavanda (opcional)"],
        preparation: ["Mezcla avena y miel", "Añade yogur", "Agrega aceite esencial", "Reposa 5 min"],
        recommendations: "Ideal para pieles sensibles. Úsala 2 veces por semana por la noche.",
        usage: ["Limpia rostro", "Aplica evitando ojos", "Deja 15-20 min", "Enjuaga con agua tibia"],
        warnings: ["Haz prueba de parche", "No uses si eres alérgico a la miel", "No dejes más de 20 min"]
    },
    {
        id: 2,
        category: "skin",
        title: "🌿 Tónico de Aloe y Pepino",
        emoji: "🥒",
        ingredients: ["½ pepino licuado", "2 cucharadas aloe vera", "1 cdta jugo limón", "5 gotas árbol de té"],
        preparation: ["Licúa pepino y cuela", "Mezcla con aloe", "Añade limón y árbol de té", "Guarda en frasco oscuro"],
        recommendations: "Refresca y desinflama. Ideal para pieles grasas o con acné.",
        usage: ["Agita antes de usar", "Aplica con algodón", "No enjuagues", "Usa por la mañana"],
        warnings: ["Evita sol si usas limón", "No apto para embarazadas", "Puede irritar piel sensible"]
    },
    {
        id: 3,
        category: "skin",
        title: "💧 Mascarilla de Agua de Rosas y Arcilla",
        emoji: "🌹",
        ingredients: ["2 cucharadas arcilla blanca", "3 cucharadas agua de rosas", "1 cdta miel", "3 gotas geranio"],
        preparation: ["Mezcla arcilla con agua", "Añade miel", "Incorpora aceite esencial", "Usa recipiente no metálico"],
        recommendations: "Hidrata sin engrasar. Perfecta para pieles mixtas.",
        usage: ["Aplica en rostro limpio", "Deja secar 10 min", "Enjuaga suavemente", "Usa 1-2 veces/semana"],
        warnings: ["No uses si tienes rosácea", "Evita contacto con ojos", "No apto si eres alérgico a geranio"]
    },
    {
        id: 4,
        category: "skin",
        title: "☀️ Protector Facial Natural",
        emoji: "🧴",
        ingredients: ["2 cucharadas aceite de girasol", "1 cucharadita cera de abejas", "1 cucharadita óxido de zinc (no nano)", "5 gotas zanahoria"],
        preparation: ["Derrite cera a baño María", "Añade aceite", "Incorpora óxido de zinc", "Vierte en pequeño tarro"],
        recommendations: "Filtro solar natural (SPF ~15). Ideal para uso diario en días nublados.",
        usage: ["Aplica antes de salir", "Reaplica cada 2 horas", "No sustituye protector comercial en sol fuerte"],
        warnings: ["No apto para veganos", "Evita ojos", "No ingieras", "No para uso en niños"]
    },
    {
        id: 5,
        category: "skin",
        title: "🌙 Suero Nocturno de Rosa Mosqueta",
        emoji: "🌹",
        ingredients: ["3 cucharadas aceite de rosa mosqueta", "5 gotas sándalo", "3 gotas vitamina E"],
        preparation: ["Mezcla todos los ingredientes", "Guarda en frasco oscuro", "Refrigera"],
        recommendations: "Regenera y reduce arrugas. Úsalo por la noche después de limpiar.",
        usage: ["Aplica 3-5 gotas", "Masajea con punta de dedos", "No enjuagues", "Usa 3-4 veces/semana"],
        warnings: ["Puede manchar ropa", "Evita sol directo después", "No apto para pieles con acné activo"]
    },

    // === CABELLO (5 recetas) ===
    {
        id: 6,
        category: "hair",
        title: "💆‍♀️ Tratamiento con Aceite de Coco",
        emoji: "🥥",
        ingredients: ["3 cucharadas aceite coco", "1 cucharada aceite ricino", "5 gotas romero", "2 gotas menta"],
        preparation: ["Calienta suavemente coco", "Mezcla con ricino", "Añade esenciales", "Enfría ligeramente"],
        recommendations: "Estimula crecimiento. Ideal para cabello fino o dañado.",
        usage: ["Aplica desde raíz", "Cubre con gorra", "Deja 30 min o toda noche", "Lava después"],
        warnings: ["Evita si tienes acné en cuero cabelludo", "No apto si eres alérgico a esenciales", "No toques ojos"]
    },
    {
        id: 7,
        category: "hair",
        title: "🍌 Mascarilla de Plátano y Agua de Coco",
        emoji: "🥤",
        ingredients: ["1 plátano maduro", "¼ taza agua de coco", "1 cucharada miel", "1 huevo (opcional)"],
        preparation: ["Tritura plátano", "Añade agua de coco", "Incorpora miel y huevo", "Mezcla bien"],
        recommendations: "Hidrata profundamente. Perfecto para cabello rizado o seco.",
        usage: ["Aplica en medios a puntas", "Deja 20-30 min", "Enjuaga con agua fría", "Usa 1 vez/semana"],
        warnings: ["Si usas huevo, enjuaga con agua fría", "No apto si eres alérgico a huevos", "Evita si tienes caspa fúngica"]
    },
    {
        id: 8,
        category: "hair",
        title: "🧼 Champú en Polvo de Shikakai",
        emoji: "🌱",
        ingredients: ["3 cucharadas polvo shikakai", "1 cucharada amla", "1 cucharada reetha", "agua caliente"],
        preparation: ["Mezcla polvos", "Añade agua hasta formar pasta", "Usa inmediatamente"],
        recommendations: "Limpia sin sulfatos. Ideal para uso ocasional. Reduce caspa.",
        usage: ["Aplica en cuero cabelludo", "Masajea 3-5 min", "Enjuaga bien", "Usa 1 vez cada 10 días"],
        warnings: ["Puede dejar residuo", "No apto para cabello teñido (puede destiñir)", "Evita ojos"]
    },
    {
        id: 9,
        category: "hair",
        title: "✨ Suero Anticaída con Cebolla",
        emoji: "🧅",
        ingredients: ["¼ taza jugo de cebolla", "2 cucharadas aceite de oliva", "5 gotas romero"],
        preparation: ["Extrae jugo de cebolla", "Mezcla con aceite", "Añade romero", "Guarda en frasco oscuro"],
        recommendations: "Estimula folículos. Estudios muestran mejora en el crecimiento capilar. [[1]]",
        usage: ["Aplica en raíces", "Masajea 5 min", "Deja 30 min", "Lava después", "Usa 2-3 veces/semana"],
        warnings: ["Fuerte olor", "No apto si tienes cuero cabelludo irritado", "Evita si eres alérgico a cebolla"]
    },
    {
        id: 10,
        category: "hair",
        title: "🧖‍♀️ Tratamiento de Huevo y Aceite de Oliva",
        emoji: "🥚",
        ingredients: ["1 huevo", "2 cucharadas aceite oliva", "1 cucharadita miel"],
        preparation: ["Bate huevo", "Añade aceite y miel", "Mezcla bien"],
        recommendations: "Fortalece y da brillo. Ideal para cabello quebradizo.",
        usage: ["Aplica en cabello húmedo", "Deja 20 min", "Enjuaga con agua fría", "Lava después"],
        warnings: ["No uses agua caliente (cuece el huevo)", "No apto si eres alérgico a huevos", "Evita si tienes caspa"]
    },

    // === LABIOS (4 recetas) ===
    {
        id: 11,
        category: "lips",
        title: "💋 Exfoliante de Azúcar y Miel",
        emoji: "🍯",
        ingredients: ["1 cucharadita azúcar moreno", "1 cucharadita miel", "½ cucharadita aceite coco"],
        preparation: ["Mezcla todos los ingredientes", "Forma una pasta granulada"],
        recommendations: "Exfolia suavemente. Ideal antes de aplicar bálsamo.",
        usage: ["Aplica con movimientos circulares", "Deja 1 min", "Enjuaga", "Seca y aplica bálsamo"],
        warnings: ["No uses si tienes heridas", "Evita si eres alérgico a miel", "No exfolies más de 2 veces/semana"]
    },
    {
        id: 12,
        category: "lips",
        title: "🧴 Bálsamo de Cacao y Almendras",
        emoji: "🍫",
        ingredients: ["2 cucharaditas manteca cacao", "1 cucharadita aceite almendras", "1 cucharadita cera abejas (opcional)"],
        preparation: ["Derrite manteca", "Añade aceite y cera", "Vierte en recipiente", "Enfría"],
        recommendations: "Perfecto para labios resecos. Úsalo diariamente, especialmente por la noche.",
        usage: ["Aplica capa fina", "Repite según necesidad", "No ingieras grandes cantidades"],
        warnings: ["No apto para veganos", "Evita si eres alérgico a frutos secos", "Guarda en lugar fresco"]
    },
    {
        id: 13,
        category: "lips",
        title: "❤️ Bálsamo de Rosa y Miel",
        emoji: "🌹",
        ingredients: ["2 cucharaditas manteca de karité", "1 cucharadita miel seca", "5 gotas aceite rosa mosqueta", "3 gotas aceite esencial de rosa"],
        preparation: ["Derrite manteca", "Añade miel y aceites", "Mezcla bien", "Vierte y enfría"],
        recommendations: "Nutre y da brillo natural. Ideal para labios sensibles.",
        usage: ["Aplica varias veces al día", "Perfecto bajo el maquillaje", "No apto para comer"],
        warnings: ["No apto para embarazadas (aceite de rosa)", "Evita si eres alérgico a miel", "Puede manchar"]
    },
    {
        id: 14,
        category: "lips",
        title: "❄️ Bálsamo Refrescante de Menta",
        emoji: "🍃",
        ingredients: ["2 cucharaditas manteca de cacao", "1 cucharadita aceite de coco", "3 gotas aceite esencial de menta"],
        preparation: ["Derrite manteca y aceite", "Añade menta", "Vierte en molde", "Enfría"],
        recommendations: "Refresca y revitaliza. Ideal para días de cansancio o deshidratación.",
        usage: ["Aplica cuando sientas sequedad", "No uses antes de dormir (puede estimular)", "Evita contacto con ojos"],
        warnings: ["No apto para niños menores de 6 años", "Evita si tienes gastritis", "Puede causar picazón en pieles sensibles"]
    },

    // === CUERPO (4 recetas) ===
    {
        id: 15,
        category: "body",
        title: "☕ Exfoliante Corporal de Café",
        emoji: "🧖‍♂️",
        ingredients: ["½ taza posos café", "¼ taza aceite almendras", "2 cucharadas azúcar moreno", "1 cucharadita miel", "5 gotas naranja"],
        preparation: ["Seca posos", "Mezcla con azúcar", "Añade aceite y miel", "Finaliza con esencial"],
        recommendations: "Reduce apariencia de celulitis. Mejora circulación. Usa antes del ejercicio.",
        usage: ["Aplica con movimientos circulares", "Deja 5 min", "Enjuaga", "Usa 1-2 veces/semana"],
        warnings: ["No uses en piel irritada", "Evita rostro", "Puede manchar ropa blanca"]
    },
    {
        id: 16,
        category: "body",
        title: "💚 Mascarilla Corporal de Arcilla Verde",
        emoji: "🪴",
        ingredients: ["3 cucharadas arcilla verde", "2 cucharadas agua rosas", "1 cucharadita miel", "5 gotas eucalipto"],
        preparation: ["Mezcla arcilla con agua", "Añade miel y esencial", "Forma pasta sin grumos"],
        recommendations: "Desintoxica y limpia profundamente. Ideal después del gimnasio o sauna.",
        usage: ["Aplica en piernas, brazos o espalda", "Deja 10-15 min", "Enjuaga", "Usa 1 vez/semana"],
        warnings: ["No apto para embarazadas", "Evita zonas con varices", "No uses si tienes piel muy seca"]
    },
    {
        id: 17,
        category: "body",
        title: "🌼 Aceite Corporal de Caléndula",
        emoji: "🌼",
        ingredients: ["½ taza aceite de girasol", "1 puñado flores secas de caléndula", "5 gotas lavanda"],
        preparation: ["Infusiona flores en aceite 4-6 semanas", "Cuela", "Añade lavanda", "Guarda en oscuro"],
        recommendations: "Cicatrizante y calmante. Ideal para pieles sensibles, irritadas o con estrías.",
        usage: ["Aplica después del baño", "Masajea suavemente", "Usa diariamente"],
        warnings: ["Haz prueba de parche", "No apto si eres alérgico a asteráceas", "Evita si tienes heridas abiertas"]
    },
    {
        id: 18,
        category: "body",
        title: "🌿 Leche Corporal de Avena y Almendra",
        emoji: "🥛",
        ingredients: ["½ taza leche de almendras", "2 cucharadas avena molida", "1 cucharada miel", "5 gotas sándalo"],
        preparation: ["Mezcla avena con leche", "Deja reposar 10 min", "Añade miel y esencial", "Filtrar si deseas textura suave"],
        recommendations: "Hidrata sin engrasar. Ideal para pieles secas o con eccema leve.",
        usage: ["Aplica en todo el cuerpo", "Deja absorber", "No enjuagues", "Usa después del baño"],
        warnings: ["No apto para alérgicos a frutos secos", "Evita si tienes eccema severo", "No apto para veganos si usas miel"]
    },

    // === NUTRICIÓN (3 recetas) ===
    {
        id: 19,
        category: "nutrition",
        title: "🍏 Batido de Espinaca y Manzana",
        emoji: "🥤",
        ingredients: ["1 taza espinacas", "1 manzana verde", "½ pepino", "1 cdta jengibre", "200 ml agua de coco"],
        preparation: ["Lava y corta", "Licúa todo", "Sirve inmediatamente"],
        recommendations: "Desintoxica y energiza. Ideal en ayunas. Rápido y nutritivo.",
        usage: ["Bebe 1 vaso por mañana", "No guardes más de 24h", "Mejor sin colar"],
        warnings: ["No apto con problemas renales", "Evita si tienes gastritis", "Consulta si estás en dieta"]
    },
    {
        id: 20,
        category: "nutrition",
        title: "🥣 Overnight Oats con Chía",
        emoji: "🥣",
        ingredients: ["½ taza avena", "1 cdta chía", "1 taza leche vegetal", "1 cdta miel", "Frutas al gusto"],
        preparation: ["Mezcla avena, chía y leche", "Añade miel", "Refrigera toda noche", "Añade frutas al día siguiente"],
        recommendations: "Alto en fibra y omega-3. Ideal para desayunos saludables.",
        usage: ["Come frío por la mañana", "Añade nueces o cacao", "No calientes en vidrio"],
        warnings: ["Bebe mucha agua con chía", "No apto para alérgicos a semillas", "Controla azúcar si tienes diabetes"]
    },
    {
        id: 21,
        category: "nutrition",
        title: "🍵 Infusión de Jengibre y Limón",
        emoji: "🍋",
        ingredients: ["1 rodaja de jengibre", "Jugo de ½ limón", "1 taza agua caliente", "1 cdta miel (opcional)"],
        preparation: ["Hierve agua", "Añade jengibre y deja 5-10 min", "Cuela", "Añade limón y miel"],
        recommendations: "Fortalece inmunidad, mejora digestión. Ideal por las mañanas.",
        usage: ["Toma 1 taza por día", "No muy caliente", "Evita si tienes acidez"],
        warnings: ["No apto si tienes gastritis severa", "Evita si estás tomando anticoagulantes", "No para niños menores de 1 año (miel)"]
    },

    // === BIENESTAR (3 recetas) ===
    {
        id: 22,
        category: "wellness",
        title: "🌼 Infusión de Manzanilla y Miel",
        emoji: "🍵",
        ingredients: ["1 cdta flores manzanilla", "1 taza agua caliente", "1 cdta miel", "Rodaja limón (opcional)"],
        preparation: ["Hierve agua", "Añade manzanilla, reposa 5-10 min", "Cuela", "Añade miel y limón"],
        recommendations: "Relaja, reduce ansiedad y mejora el sueño. Ideal antes de dormir.",
        usage: ["Toma 1 taza por noche", "No muy caliente", "Evita con sedantes"],
        warnings: ["No apto para alérgicos a asteráceas", "No para menores de 1 año", "Puede interactuar con medicamentos"]
    },
    {
        id: 23,
        category: "wellness",
        title: "🛁 Sales de Baño con Lavanda",
        emoji: "🧂",
        ingredients: ["1 taza sales Epsom", "½ taza sal marina", "10 gotas lavanda", "1 cdta bicarbonato"],
        preparation: ["Mezcla sales", "Añade aceite esencial gota a gota", "Incorpora bicarbonato", "Guarda en frasco hermético"],
        recommendations: "Relaja músculos y reduce estrés. Perfecto después del ejercicio.",
        usage: ["Agrega ½ taza al baño", "Remoja 20-30 min", "No uses con heridas"],
        warnings: ["Evita con problemas renales", "No apto para embarazadas", "No ingieras"]
    },
    {
        id: 24,
        category: "wellness",
        title: "🧠 Aceite para Masaje de Romero",
        emoji: "🌿",
        ingredients: ["¼ taza aceite de oliva", "10 gotas aceite esencial de romero", "5 gotas limón"],
        preparation: ["Mezcla aceite base con esenciales", "Guarda en frasco oscuro", "Agita antes de usar"],
        recommendations: "Estimula circulación y concentración. Ideal para masajes en sienes o nuca.",
        usage: ["Aplica con masaje suave", "No uses antes de exponerte al sol", "No apto para epilepsia"],
        warnings: ["Evita exposición solar después", "No apto para epilepsia", "No para uso en niños pequeños"]
    }
];

// Renderizar recetas
function renderRecipes(category = "all") {
    const container = document.getElementById("recipes-container");
    container.innerHTML = "";

    const filtered = category === "all" ? recipes : recipes.filter(r => r.category === category);

    filtered.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "recipe-card visible";
        card.innerHTML = `
            <div class="recipe-header">
                <h2 class="recipe-title">${recipe.emoji} ${recipe.title}</h2>
            </div>
            <div class="tabs">
                <button class="tab-btn active" data-target="ingredients${recipe.id}">🌿 Ingredientes</button>
                <button class="tab-btn" data-target="preparation${recipe.id}">📝 Preparación</button>
                <button class="tab-btn" data-target="recommendations${recipe.id}">💡 Recomendaciones</button>
                <button class="tab-btn" data-target="usage${recipe.id}">🧴 Uso</button>
                <button class="tab-btn" data-target="warnings${recipe.id}">⚠️ Advertencias</button>
            </div>
            <div class="tab-content">
                <div id="ingredients${recipe.id}" class="content-section active">
                    <h3>Ingredientes:</h3>
                    <ul>${recipe.ingredients.map(i => `<li class="ingredient-item">${i}</li>`).join("")}</ul>
                </div>
                <div id="preparation${recipe.id}" class="content-section">
                    <h3>Preparación:</h3>
                    <ol>${recipe.preparation.map(p => `<li>${p}</li>`).join("")}</ol>
                </div>
                <div id="recommendations${recipe.id}" class="content-section">
                    <h3>Recomendaciones:</h3>
                    <p>${recipe.recommendations}</p>
                </div>
                <div id="usage${recipe.id}" class="content-section">
                    <h3>Uso:</h3>
                    <ol>${recipe.usage.map(u => `<li>${u}</li>`).join("")}</ol>
                </div>
                <div id="warnings${recipe.id}" class="content-section">
                    <div class="warning-box">
                        <p class="warning-title">⚠️ ADVERTENCIAS:</p>
                        <ul>${recipe.warnings.map(w => `<li>${w}</li>`).join("")}</ul>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    setupTabListeners();
}

function setupTabListeners() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.recipe-card');
            card.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            card.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            const target = this.getAttribute('data-target');
            card.querySelector(`#${target}`).classList.add('active');
        });
    });
}

// Filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        renderRecipes(this.getAttribute('data-category'));
    });
});

// Inicializar
document.addEventListener('DOMContentLoaded', () => renderRecipes());