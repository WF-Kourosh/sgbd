// Silvio's answer. There is no server: WhatsApp opens with the message written, and he picks who gets it.

// If neither weekend works, the pick brings its own words.
export const prayer = (pick, template) => pick.prayer ?? template.replace('{weekend}', pick.full);

// No phone number on purpose: the repository is public, so nobody's contact details belong in it.
export const whatsapp = text => `https://wa.me/?text=${encodeURIComponent(text)}`;
