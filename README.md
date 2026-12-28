# Kahraman Takım Kurucu

**Ders:** Mobil Uygulama Geliştirme I (Final Projesi)  
**Öğrenci:** [HÜMEYRA DEMİR]  
**Öğrenci No:** [241000110581]  
**Figma Tasarımı:** [https://www.figma.com/design/zPK4NJsewz7wt9Rg7ZfRYp/Kahraman-Tak%C4%B1m-Kurucu---DOT311?node-id=19-26&p=f&t=ZfsaRYc8kGMQ6GL4-0]

---

## Proje Hakkında
Verilen GitHub Gist JSON veri setinden kahraman bilgilerini çekerek kullanıcının karakterleri inceleyebildiği, arama/filtreleme yapabildiği ve kendi takımını oluşturabildiği React Native (Expo) mobil uygulamasıdır.

## Kişisel Kural (Öğrenci Numarasına Göre)
* **Son Hane:** 0–1 *(kendi son hanene göre güncelle)*
* **Takım Kapasitesi:** 3
* **Ağırlıklı Stat:** `power`
* **Takım Puanı Formülü:** `(Takımın 4 Stat Toplamı) + (Ağırlıklı Stat Toplamı)`

## Kullanılan Teknolojiler ve Mimari
* **React Native & Expo**
* **Navigasyon:** Stack Navigator & Bottom Tab Navigator (`id` parametresi ile detay geçişi)
* **State Yönetimi:** Context API (`TeamContext`)
* **Kalıcı Depolama:** AsyncStorage
* **Veri Çekme:** `useEffect` ve `fetch` (Yükleniyor ve hata durumları dahil)
* **Bileşenler (Components):** `AppButton`, `HeroCard`, `StatBar`

## Yapay Zekâ Kullanım Beyanı
 hata ayıklama, GitHub branch/push işlemler.
