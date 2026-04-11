import { Feather } from "@expo/vector-icons";
import React from "react";
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useColors } from "@/hooks/useColors";

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  destructive?: boolean;
}

export default function ConfirmModal({
  visible,
  title,
  message,
  confirmLabel = "Confirm",
  onConfirm,
  onCancel,
  destructive = false,
}: Props) {
  const colors = useColors();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.overlay} onPress={onCancel}>
        <Pressable>
          <View style={[styles.card, { backgroundColor: colors.card }]}>
            <View style={[styles.iconWrap, { backgroundColor: destructive ? "#EF444418" : colors.secondary }]}>
              <Feather
                name={destructive ? "alert-triangle" : "help-circle"}
                size={26}
                color={destructive ? "#EF4444" : colors.primary}
              />
            </View>
            <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
            <Text style={[styles.message, { color: colors.mutedForeground }]}>{message}</Text>
            <View style={styles.buttons}>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: colors.muted }]}
                onPress={onCancel}
                activeOpacity={0.8}
              >
                <Text style={[styles.btnText, { color: colors.foreground }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, { backgroundColor: destructive ? "#EF4444" : colors.primary }]}
                onPress={onConfirm}
                activeOpacity={0.8}
              >
                <Text style={[styles.btnText, { color: "#fff" }]}>{confirmLabel}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    width: "100%",
    maxWidth: 340,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: { fontSize: 18, fontWeight: "800" as const, marginBottom: 8, textAlign: "center" },
  message: { fontSize: 14, textAlign: "center", lineHeight: 20, marginBottom: 24 },
  buttons: { flexDirection: "row", gap: 10, width: "100%" },
  btn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: { fontSize: 15, fontWeight: "700" as const },
});
