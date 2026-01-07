
import { TransformationOption } from './types';

export const HAIRSTYLES: TransformationOption[] = [
  {
    id: 'original-hair',
    label: 'Keep Hair',
    prompt: 'Keep the original hairstyle exactly as it is.',
    icon: '👤'
  },
  {
    id: 'bro-flow',
    label: 'Bro Flow',
    prompt: 'Change only the hairstyle to a Bro Flow — medium-length hair flowing naturally backward with soft volume.',
    icon: '🌊'
  },
  {
    id: 'cornrow-braids',
    label: 'Cornrows',
    prompt: 'Change only the hairstyle to neat, professional cornrow braids following the shape of the scalp.',
    icon: '🧶'
  },
  {
    id: 'french-crop',
    label: 'French Crop',
    prompt: 'Change only the hairstyle to a modern french crop with a textured top and a clean fade on the sides.',
    icon: '💇‍♂️'
  },
  {
    id: 'crew-cut',
    label: 'Crew Cut',
    prompt: 'Change only the hairstyle to a classic crew cut with short sides and a slightly longer, tapered top.',
    icon: '💈'
  },
  {
    id: 'defined-curls',
    label: 'Defined Curls',
    prompt: 'Change only the hairstyle to medium-length defined curls with natural volume and texture.',
    icon: '🌀'
  },
  {
    id: 'men-bun',
    label: "Men's Bun",
    prompt: 'Change only the hairstyle to a sleek man bun tied neatly at the back or crown.',
    icon: '👱'
  },
  {
    id: 'undercut',
    label: 'Undercut',
    prompt: 'Change only the hairstyle to a sharp undercut with long hair on top swept to the side.',
    icon: '✂️'
  },
  {
    id: 'buzz-cut',
    label: 'Buzz Cut',
    prompt: 'Change only the hairstyle to a clean, uniform buzz cut.',
    icon: '🪒'
  },
  {
    id: 'bald',
    label: 'Bald',
    prompt: 'Change only the hairstyle to a completely bald, smooth-shaven head with no hair.',
    icon: '👨‍🦲'
  }
];

export const BEARD_STYLES: TransformationOption[] = [
  {
    id: 'original-beard',
    label: 'Keep Beard',
    prompt: 'Keep the original facial hair exactly as it is.',
    icon: '🧔'
  },
  {
    id: 'no-beard',
    label: 'Clean Shaven',
    prompt: 'Make the face completely clean-shaven with no facial hair.',
    icon: '🪒'
  },
  {
    id: 'flanders-mustache',
    label: 'Ned Mustache',
    prompt: 'Change the facial hair to a thick, bushy chevron mustache that completely covers the upper lip, in the iconic style of Ned Flanders.',
    icon: '🥸'
  },
  {
    id: 'mustache',
    label: 'Mustache',
    prompt: 'Change the facial hair to a well-groomed classic mustache.',
    icon: '👨'
  },
  {
    id: 'soul-patch',
    label: 'Soul Patch',
    prompt: 'Change the facial hair to a neat soul patch just below the lower lip.',
    icon: '💎'
  },
  {
    id: 'goatee',
    label: 'Goatee',
    prompt: 'Change the facial hair to a defined goatee on the chin.',
    icon: '🐐'
  },
  {
    id: 'van-dyke',
    label: 'Van Dyke',
    prompt: 'Change the facial hair to a Van Dyke style (unconnected mustache and goatee).',
    icon: '🎨'
  },
  {
    id: 'light-stubble',
    label: 'Light Stubble',
    prompt: 'Add very light facial stubble (1-day growth).',
    icon: '✨'
  },
  {
    id: 'heavy-stubble',
    label: 'Heavy Stubble',
    prompt: 'Add heavy facial stubble (5-day growth).',
    icon: '🌑'
  },
  {
    id: 'light-beard',
    label: 'Light Beard',
    prompt: 'Change the facial hair to a short, well-trimmed light beard.',
    icon: '🧸'
  },
  {
    id: 'full-beard',
    label: 'Full Beard',
    prompt: 'Change the facial hair to a thick, well-groomed full beard.',
    icon: '🧔‍♂️'
  }
];

export const APP_CONFIG = {
  MODEL: 'gemini-2.5-flash-image',
};
