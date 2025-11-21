import { OpenAI } from 'openai';
import { OrthographyResponseDto } from '../dtos';

interface Options {
  prompt: string;
  // maxTokens?: number;
}
export const orthographyCheckUseCase = async( openai: OpenAI, options : Options) :Promise<OrthographyResponseDto> => {
  const { prompt } = options;
  const completion = await openai.chat.completions.create({
    messages: [{role: "system", content: `
    The serán proveídos textos en español con posibles errores ortográficos y gramaticales.
    Las palabras deben existir en la RAE.
    Debes de responder en formatos JSON.
    Tu tarea es corregirlos y retornar soluciones.
    Devuelve también un porcentaje de acierto.
    Si no hay errores, felicita al usuario.
    Ejemplo de salida:
    {
      userScore: number,
      errors: string[], // ['error => solucion']
      message: string // Usa emojis y texto para felicitar al usuario
    }
    .
    `},
      {role: "user", content: prompt}],
    model: "gpt-5.1",
    temperature: 0.3,
    response_format: {type: "json_object"}
  });
  return JSON.parse(<string>completion.choices[0].message.content);
}
