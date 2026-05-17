import api from "@/src/services/api";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchLandingData = async () => {
    try {
      console.log("Memulai tarik data dari Hostinger...");
      const res = await api.get("/landing-data");

      // LOG UNTUK CEK DI TERMINAL:
      console.log("Data Berhasil Diterima:", res.data.status);
      console.log(
        "Jumlah Produk Nasional:",
        res.data.data.products?.national?.length,
      );

      if (res.data && res.data.data) {
        setData(res.data.data);
      }
    } catch (e: any) {
      console.error("API Error Detail:", e.message);
      if (e.response) {
        console.log("Server Error Response:", e.response.data);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLandingData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchLandingData();
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text style={{ marginTop: 10, color: "#666" }}>
          Menyambungkan ke Server...
        </Text>
      </View>
    );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* HEADER FIXED */}
      <View style={styles.header}>
        <Text style={styles.logo}>
          PONDASI<Text style={{ color: "#2563eb" }}>KITA</Text>
        </Text>
        <TouchableOpacity style={styles.iconCircle}>
          <Ionicons name="search" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#2563eb"
          />
        }
      >
        {/* 1. BANNER SECTION (Jika ada gambarnya) */}
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.bannerContainer}
        >
          {data?.banners?.map((b: any, i: number) => {
            // Filter jika path gambar mengandung "C:\" (error database kamu)
            const isImageValid = b.img && !b.img.includes("C:\\");
            return (
              <View key={i} style={styles.bannerCard}>
                <Image
                  source={{
                    uri: isImageValid
                      ? b.img
                      : "https://via.placeholder.com/800x400.png?text=PondasiKita",
                  }}
                  style={styles.bannerImage}
                />
                <View style={styles.bannerOverlay}>
                  <Text style={styles.bannerTitle}>
                    {b.title || "Promo Material"}
                  </Text>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* 2. KATEGORI UTAMA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kategori Utama</Text>
          <View style={styles.categoryGrid}>
            {data?.categories?.map((cat: any) => (
              <TouchableOpacity key={cat.id} style={styles.categoryItem}>
                <View style={styles.categoryIconBox}>
                  <FontAwesome5
                    name={
                      cat.icon_class
                        ? cat.icon_class.replace("fas fa-", "")
                        : "tools"
                    }
                    size={20}
                    color="#000"
                  />
                </View>
                <Text style={styles.categoryName}>{cat.nama_kategori}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 3. TREN NASIONAL (PRODUK NYATA DARI JSON KAMU) */}
        <View style={[styles.section, { marginBottom: 50 }]}>
          <Text style={styles.sectionTitle}>Tren Nasional</Text>
          <View style={styles.productGrid}>
            {data?.products?.national?.map((p: any) => (
              <TouchableOpacity key={p.id} style={styles.productCard}>
                <Image
                  source={{ uri: p.gambar_utama }}
                  style={styles.productImage}
                />
                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>
                    {p.nama_barang}
                  </Text>
                  <Text style={styles.productPrice}>
                    Rp {parseFloat(p.harga).toLocaleString("id-ID")}
                  </Text>
                  <View style={styles.storeBadge}>
                    <Text style={styles.storeText}>{p.nama_toko}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  logo: { fontSize: 22, fontWeight: "900", fontStyle: "italic" },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f4f4f5",
    justifyContent: "center",
    alignItems: "center",
  },
  bannerContainer: { marginTop: 10, paddingLeft: 20 },
  bannerCard: {
    width: width - 60,
    height: 180,
    marginRight: 15,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#333",
  },
  bannerImage: { width: "100%", height: "100%", opacity: 0.8 },
  bannerOverlay: { position: "absolute", bottom: 15, left: 15 },
  bannerTitle: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  section: { marginTop: 30, paddingHorizontal: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#000",
    marginBottom: 15,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryItem: { width: "23%", alignItems: "center", marginBottom: 20 },
  categoryIconBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#eee",
  },
  categoryName: {
    fontSize: 10,
    fontWeight: "700",
    color: "#334",
    textAlign: "center",
    marginTop: 5,
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  productCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#eee",
    marginBottom: 15,
    overflow: "hidden",
  },
  productImage: { width: "100%", height: 150, backgroundColor: "#f9f9f9" },
  productInfo: { padding: 10 },
  productName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1a1a1a",
    height: 35,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: "900",
    color: "#2563eb",
    marginTop: 5,
  },
  storeBadge: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  storeText: {
    fontSize: 9,
    color: "#999",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});
