// Uygulama renk paleti ve kişisel takım kuralları
export const Colors = {
    background: '#0B132B', // Ana koyu lacivert arka plan
    card: '#1C2541',       // Kart arka planı
    cardLight: '#253256',  // Arama kutusu / ikincil kutular
    gold: '#E5A900',       // Altın sarısı vurgu rengi (butonlar, aktif sekme)
    goldDark: '#B8860B',   // Koyu altın
    text: '#FFFFFF',       // Ana beyaz yazı
    textMuted: '#9FB6D4',  // İkincil gri-mavi yazı
    border: '#3A506B',     // İnce kenarlık çizgisi
    green: '#22A06B',      // Kolay / Takımda etiketi
    orange: '#F59E0B',     // Orta zorluk etiketi
    red: '#E03131',        // Zor / Çıkar butonu
    blue: '#2F6FED',       // Defense stat barı
    purple: '#7B4FD6',     // Magic stat barı
    speedGreen: '#12B886', // Speed stat barı
};

// Öğrenci numarası son hane: 1
export const TEAM_CAPACITY = 3;
export const WEIGHTED_STAT = 'power';

// API Adresi (Hocanın verdiği GitHub Gist JSON)
export const API_URL =
    'https://gist.githubusercontent.com/canmese/b342a0ac9755ad2637aeee42aef67dbb/raw/0f9ac3a7be53c31afcbfe51e56e200b13a944821/game-data.json';