
import { ConversionType } from './types';

/**
 * A record that maps conversion types to specific prompt strings.
 * These prompts are used to instruct the AI on how to transform an image.
 * @type {Record<ConversionType, string>}
 */
export const CONVERSION_PROMPTS: Record<ConversionType, string> = {
  [ConversionType.BLACK_AND_WHITE]: "Convert this image to a dramatic, high-contrast black and white photo. Emphasize textures and shadows.",
  [ConversionType.PSYCHEDELIC]: "Transform this image into a weird, vibrant, psychedelic masterpiece. Use swirling colors, distorted patterns, melting effects, and make it look surreal and trippy, like a vivid dream.",
};
