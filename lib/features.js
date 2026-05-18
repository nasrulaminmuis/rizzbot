/**
 * Konversi teks ke audio menggunakan Google TTS API
 * @param {string} text
 * @param {string} lang
 * @returns {Promise<Buffer>}
 */
export async function textToAudio(text, lang = 'id') {
  try {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${lang}&client=tw-ob`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    if (!res.ok) throw new Error(`Gagal mengambil audio: ${res.statusText}`);

    const arrayBuffer = await res.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    console.error('Error textToAudio:', error);
    throw error;
  }
}

export default {
  textToAudio
};
