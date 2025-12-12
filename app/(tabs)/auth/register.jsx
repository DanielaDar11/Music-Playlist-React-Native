import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { z } from "zod";
import { hashPassword } from "../../../services/criptare";
import { getUserByEmail, registerUser } from "../../../services/db";

// validare inregistrare
const registerSchema = z.object({
  email: z
    .string()
    .min(5, "Emailul este obligatoriu minim 5 caractere")
    .email("Email invalid"),
  password: z
    .string()
    .min(12, "Parola trebuie să aibă cel puțin 12 caractere")
    .regex(
      /(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
      "Parola trebuie  să conțină 12 caractere o literă mare, o cifră și un caracter special (!@#$%^&*)"
    ),
});

export default function RegisterScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });

  const handleRegister = async () => {
    setErrors({ email: "", password: "" });

    try {
      registerSchema.parse({ email, password });

      if (getUserByEmail(email)) {
        setErrors({ email: "Email-ul există deja!", password: "" });
        return;
      }

      const hashedPassword = await hashPassword(password);
      const userId = registerUser(email, hashedPassword);

      if (userId) {
        router.push("/auth/login");
      } else {
        setErrors({
          email: "",
          password: "Nu s-a putut înregistra utilizatorul.",
        });
      }
    } catch (err) {
      if (err instanceof z.ZodError) {
        const newErrors = { email: "", password: "" };
        err.issues.forEach((issue) => {
          if (issue.path[0] === "email") newErrors.email = issue.message;
          if (issue.path[0] === "password") newErrors.password = issue.message;
        });
        setErrors(newErrors);
      } else {
        setErrors({ email: "", password: err.message });
      }
    }
  };

  return (
    <LinearGradient
      colors={["#bb73faff", "#1e005bff"]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.push("/")}
            >
              <FontAwesome name="arrow-left" size={24} color="#fff" />
            </Pressable>

            <Image
              source={require("../../../assets/logo3.webp")}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.title}>Înregistrare</Text>

            <View style={styles.viewinput}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#ddd"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email ? (
                <Text style={styles.errorText}>{errors.email}</Text>
              ) : null}
            </View>

            <View style={styles.viewinput}>
              <TextInput
                style={styles.input}
                placeholder="Parolă"
                placeholderTextColor="#ddd"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              {errors.password ? (
                <Text style={styles.errorText}>{errors.password}</Text>
              ) : null}
            </View>

            <Pressable style={styles.button} onPress={handleRegister}>
              <Text style={styles.buttonText}>Înregistrează-te</Text>
            </Pressable>

            <Pressable onPress={() => router.push("/auth/login")}>
              <Text style={styles.linkText}>Ai deja cont? Autentifică-te</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
  },

  logo: {
    width: 200,
    height: 200,
    marginBottom: 30,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: "#fff",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 40,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  button: {
    width: "94%",
    backgroundColor: "#a100e0ff",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  linkText: {
    color: "#fff",
    textAlign: "center",
    marginTop: 5,
    textDecorationLine: "underline",
  },
  errorText: {
    color: "#ff0d00ff",
    width: "100%",
    marginBottom: 20,
    fontSize: 16,
    fontWeight: "bold",
  },
  viewinput: {
    marginBottom: 20,
    width: "94%",
  },
});
