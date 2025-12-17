import "./global.css";
import { useState, useCallback } from "react";
import { Text, View, TouchableOpacity, StatusBar } from "react-native";
import * as Haptics from "expo-haptics";
import {
  useFonts,
  Poppins_400Regular,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import * as SplashScreen from "expo-splash-screen";

// Splash screen'i otomatik gizlemeyi engelle
SplashScreen.preventAutoHideAsync();

// Aktivite önerileri listesi
const aktiviteler: string[] = [
  "10 dakika yürüyüş yap 🚶",
  "1 sayfa kitap oku 📖",
  "Birine mesaj at 💬",
  "Bir bardak su iç 💧",
  "Masanı toparla 🗂️",
  "Sevdiğin bir şarkıyı aç 🎵",
  "5 dakika nefes egzersizi yap 🧘",
  "Pencereyi aç, temiz hava al 🌬️",
  "Eski bir arkadaşını ara 📞",
  "Bugün için minnettarlık listesi yaz ✨",
  "10 dakika meditasyon yap 🧠",
  "Bir fincan çay veya kahve yap ☕",
  "Fotoğraf galerine bak, güzel anıları hatırla 📸",
  "Kısa bir germe egzersizi yap 🤸",
  "Yarın için bir hedef belirle 🎯",
];

export default function App() {
  const [oneri, setOneri] = useState<string>("Butona bas ve günün aktivitesini öğren!");
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  const rastgeleOneriSec = async () => {
    // Haptic feedback ver
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Rastgele bir aktivite seç
    const rastgeleIndex = Math.floor(Math.random() * aktiviteler.length);
    setOneri(aktiviteler[rastgeleIndex]);
  };

  return (
    <View 
      className="flex-1 bg-gradient-to-b from-purple-600 to-indigo-800"
      onLayout={onLayoutRootView}
    >
      <StatusBar barStyle="light-content" />
      
      {/* Arka plan rengi için ek View */}
      <View className="flex-1 bg-indigo-900 justify-center items-center px-6">
        
        {/* Başlık */}
        <Text 
          className="text-4xl text-white text-center mb-4"
          style={{ fontFamily: "Poppins_700Bold" }}
        >
          Bugün Ne Yapalım?
        </Text>
        
        {/* Alt başlık */}
        <Text 
          className="text-lg text-indigo-300 text-center mb-12"
          style={{ fontFamily: "Poppins_400Regular" }}
        >
          Günlük aktivite önerin hazır!
        </Text>

        {/* Öneri Kartı */}
        <View className="bg-white/10 rounded-3xl p-8 w-full mb-12 border border-white/20">
          <Text 
            className="text-2xl text-white text-center leading-relaxed"
            style={{ fontFamily: "Poppins_600SemiBold" }}
          >
            {oneri}
          </Text>
        </View>

        {/* Buton */}
        <TouchableOpacity
          onPress={rastgeleOneriSec}
          activeOpacity={0.8}
          className="bg-yellow-400 py-5 px-12 rounded-full shadow-lg"
        >
          <Text 
            className="text-indigo-900 text-xl"
            style={{ fontFamily: "Poppins_700Bold" }}
          >
            🎲 Ne Yapalım?
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text 
          className="absolute bottom-10 text-indigo-400 text-sm"
          style={{ fontFamily: "Poppins_400Regular" }}
        >
          Her gün yeni bir şey dene!
        </Text>
      </View>
    </View>
  );
}