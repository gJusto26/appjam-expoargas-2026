import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Healthcheck endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', app: 'MarketWay', timestamp: new Date().toISOString() });
  });

  // AI Natural Language Search Endpoint
  app.post('/api/ai-search', async (req, res) => {
    try {
      const { query } = req.body;
      if (!query || typeof query !== 'string') {
        res.status(400).json({ error: 'Query inválida.' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const prompt = `Você é o assistente inteligente do supermercado MarketWay.
O usuário buscou ou descreveu: "${query}".

Temos as seguintes categorias de produtos no supermercado:
- Massas e Grãos (Corredor 2): Arroz, Macarrão, Molho de Tomate, Farinha de Trigo, Feijão
- Laticínios (Corredor 4): Leite Integral, Queijo Mussarela, Presunto, Manteiga, Queijo Parmesão Ralado
- Bebidas (Corredor 3): Café, Filtro de Café, Açúcar, Suco de Laranja, Refrigerante
- Carnes (Corredor 5): Carne Bovina Picanha, Linguiça Toscana, Carvão, Peito de Frango
- Limpeza (Corredor 6): Sabão em Pó, Detergente Líquido, Amaciante
- Higiene & Bebês (Corredor 7): Papel Higiênico, Shampoo, Fralda
- Padaria & Hortifruti (Corredor 1): Pão Francês, Maçã Fuji

Retorne estritamente um JSON no seguinte formato (sem markdown wrappers nem texto extra):
{
  "interpretedIntent": "resumo sucinto da intenção (ex: Ingredientes para preparar uma lasanha deliciosa)",
  "suggestedProducts": ["Nome do Produto 1", "Nome do Produto 2"],
  "tips": "Uma dica rápida de compras ou localização (ex: Os laticínios ficam no Corredor 4, ao lado das massas no Corredor 2)"
}`;

          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
          });

          const responseText = response.text || '';
          // Clean JSON string if wrapped in code blocks
          const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(cleanedText);

          res.json({ success: true, aiGenerated: true, data: parsed });
          return;
        } catch (aiError) {
          console.warn('Gemini API query fallback to smart rules:', aiError);
        }
      }

      // Local rule-based intelligent fallback if API key not available or error
      const lower = query.toLowerCase();
      let intent = `Itens sugeridos para "${query}"`;
      let suggested: string[] = [];
      let tips = 'Produtos organizados em corredores próximos para otimizar sua rota.';

      if (lower.includes('lasanha')) {
        intent = 'Ingredientes completos para montar uma Lasanha Caseira';
        suggested = ['Macarrão 500g', 'Molho de Tomate', 'Queijo Mussarela', 'Presunto Fatiado', 'Queijo Parmesão Ralado'];
        tips = 'Pegue a massa e o molho no Corredor 2, e os frios logo em seguida no Corredor 4.';
      } else if (lower.includes('churrasco')) {
        intent = 'Kit completo para Churrasco de Sucesso';
        suggested = ['Carne Bovina Picanha', 'Linguiça Toscana', 'Carvão vegetal', 'Refrigerante 2L', 'Pão Francês'];
        tips = 'O açougue e o carvão estão localizados no Corredor 5, perto das bebidas no Corredor 3.';
      } else if (lower.includes('café') || lower.includes('matinal') || lower.includes('da manhã')) {
        intent = 'Produtos para um Café da Manhã completo';
        suggested = ['Café 500g', 'Filtro de Café', 'Leite Integral 1L', 'Pão Francês', 'Manteiga Extra', 'Queijo Mussarela'];
        tips = 'Comece pela Padaria no Corredor 1, pegue o café no Corredor 3 e os laticínios no Corredor 4.';
      } else if (lower.includes('limpeza') || lower.includes('faxina')) {
        intent = 'Produtos para limpeza geral da casa';
        suggested = ['Sabão em Pó', 'Detergente Líquido', 'Amaciante Concentrado', 'Papel Higiênico 12un'];
        tips = 'Todos os produtos de limpeza estão concentrados no Corredor 6.';
      } else if (lower.includes('almoço') || lower.includes('janta') || lower.includes('massa')) {
        intent = 'Ingredientes para refeição rápida';
        suggested = ['Arroz 5kg', 'Peito de Frango', 'Macarrão 500g', 'Molho de Tomate', 'Suco de Laranja Integral 1L'];
        tips = 'Crie sua rota iniciando no Corredor 2 para grãos e molhos.';
      } else {
        intent = `Sugestão personalizada para "${query}"`;
        suggested = ['Arroz 5kg', 'Leite Integral 1L', 'Café 500g', 'Queijo Mussarela', 'Sabão em Pó'];
        tips = 'Confira os corredores destacados no mapa interativo.';
      }

      res.json({
        success: true,
        aiGenerated: false,
        data: {
          interpretedIntent: intent,
          suggestedProducts: suggested,
          tips,
        },
      });
    } catch (err) {
      res.status(500).json({ error: 'Erro interno ao processar busca por IA.' });
    }
  });

  // Vite middleware for development vs Static file serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[MarketWay] Servidor rodando em http://localhost:${PORT}`);
  });
}

startServer();
