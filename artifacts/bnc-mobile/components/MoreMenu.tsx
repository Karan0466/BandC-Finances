import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";

export interface MenuItem {
  label: string;
  icon: keyof typeof Feather.glyphMap;
  destructive?: boolean;
  onPress: () => void;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  items: MenuItem[];
  anchorRight?: number;
  anchorTop?: number;
}

export default function MoreMenu({ visible, onClose, items, anchorRight = 16, anchorTop = 60 }: Props) {
  const colors = useColors();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <View
          style={[
            styles.menu,
            {
              backgroundColor: colors.card,
              right: anchorRight,
              top: anchorTop,
              borderColor: colors.border,
            },
          ]}
        >
          {items.map((item, idx) => (
            <React.Fragment key={item.label}>
              {idx > 0 && <View style={[styles.divider, { backgroundColor: colors.border }]} />}
              <TouchableOpacity
                style={styles.item}
                onPress={() => {
                  Haptics.selectionAsync();
                  onClose();
                  setTimeout(item.onPress, 100);
                }}
                activeOpacity={0.7}
              >
                <Feather
                  name={item.icon}
                  size={17}
                  color={item.destructive ? "#EF4444" : colors.foreground}
                  style={{ marginRight: 12 }}
                />
                <Text
                  style={[
                    styles.itemText,
                    { color: item.destructive ? "#EF4444" : colors.foreground },
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            </React.Fragment>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },
  menu: {
    position: "absolute",
    minWidth: 200,
    borderRadius: 14,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 12,
    overflow: "hidden",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  itemText: {
    fontSize: 15,
    fontWeight: "500",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: 16,
  },
});
