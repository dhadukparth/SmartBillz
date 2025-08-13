import React, { useEffect, useState } from "react";
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import { Check, ChevronDown } from "../../../assets/icons";
import InputBox from "../InputBox";
import { Caption, Label } from "../Text";

export interface DropdownItem {
  label: string;
  value: string | number;
  disabled?: boolean;
}

interface CustomDropdownProps {
  label?: string;
  placeholder?: string;
  data: DropdownItem[];
  onSelect?: (item: DropdownItem | null) => void;
  searchable?: boolean;
  disabled?: boolean;
  maxHeight?: number;
  value?: string | number;
  searchPlaceholder?: string;
  emptyText?: string;
  containerStyle?: object;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  label,
  placeholder = "Select an option",
  data,
  onSelect,
  searchable = true,
  disabled = false,
  maxHeight = 250,
  value,
  searchPlaceholder = "Search...",
  emptyText = "No options found",
  containerStyle,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [selectedItem, setSelectedItem] = useState<DropdownItem | null>(null);
  const [filteredData, setFilteredData] = useState<DropdownItem[]>(data);

  // Initialize selected item based on value prop
  useEffect(() => {
    if (value !== undefined) {
      const selected = data.find((item) => item.value === value);
      setSelectedItem(selected || null);
    }
  }, [value, data]);

  // Filter data based on search text
  useEffect(() => {
    if (searchText.trim() === "") {
      setFilteredData(data);
    } else {
      const filtered = data.filter((item) =>
        item.label.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredData(filtered);
    }
  }, [searchText, data]);

  const handleToggleDropdown = () => {
    if (disabled) return;
    setIsVisible(!isVisible);
    if (!isVisible) {
      setSearchText("");
    } else {
      Keyboard.dismiss();
    }
  };

  const handleCloseDropdown = () => {
    setIsVisible(false);
    setSearchText("");
    Keyboard.dismiss();
  };

  const handleSelectItem = (item: DropdownItem) => {
    if (item.disabled) return;

    setSelectedItem(item);
    onSelect?.(item);
    handleCloseDropdown();
  };

  const getDisplayText = () => {
    return selectedItem?.label || placeholder;
  };

  const renderDropdownItem = (item: DropdownItem, index: number) => {
    const isSelected = selectedItem?.value === item.value;

    return (
      <TouchableOpacity
        key={`${item.value}-${index}`}
        style={[
          styles.dropdownItem,
          isSelected && styles.selectedItem,
          item.disabled && styles.disabledItem,
        ]}
        onPress={() => handleSelectItem(item)}
        disabled={item.disabled}
      >
        <Label
          style={[
            styles.itemText,
            isSelected && styles.selectedItemText,
            item.disabled && styles.disabledItemText,
          ]}
          numberOfLines={1}
        >
          {item.label}
        </Label>
        {isSelected && <Check width={16} height={16} />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Caption style={styles.label}>{label}</Caption>}

      <View style={styles.wrapper}>
        <TouchableOpacity
          style={[
            styles.inputContainer,
            disabled && styles.inputContainerDisabled,
          ]}
          onPress={handleToggleDropdown}
          disabled={disabled}
        >
          <Label 
            style={[
              styles.inputText,
              !selectedItem && styles.placeholderText
            ]} 
            numberOfLines={1}
          >
            {getDisplayText()}
          </Label>
          <ChevronDown 
            width={16} 
            height={16} 
            style={[
              styles.arrow,
              isVisible && styles.arrowRotated
            ]} 
          />
        </TouchableOpacity>

        {isVisible && (
          <>
            <TouchableOpacity 
              style={styles.backdrop} 
              onPress={handleCloseDropdown}
              activeOpacity={1}
            />
            <View style={styles.dropdownContainer}>
            {searchable && (
              <View style={styles.searchContainer}>
                <InputBox
                  label=""
                  placeholder={searchPlaceholder}
                  value={searchText}
                  onChangeText={setSearchText}
                  groupStyle={styles.searchInputGroup}
                />
              </View>
            )}

            <ScrollView
              style={[styles.dropdown, { maxHeight }]}
              showsVerticalScrollIndicator={true}
              nestedScrollEnabled={true}
              keyboardShouldPersistTaps="handled"
              scrollEnabled={true}
              bounces={false}
              overScrollMode="never"
            >
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => renderDropdownItem(item, index))
              ) : (
                <View style={styles.emptyContainer}>
                  <Label style={styles.emptyText}>{emptyText}</Label>
                </View>
              )}
            </ScrollView>
            </View>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  wrapper: {
    position: "relative",
    zIndex: 1,
  },
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  inputContainerDisabled: {
    backgroundColor: "#f5f5f5",
    borderColor: "#e0e0e0",
  },
  inputText: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  placeholderText: {
    color: "#999",
  },
  arrow: {
    marginLeft: 8,
    transform: [{ rotate: "0deg" }],
  },
  arrowRotated: {
    transform: [{ rotate: "180deg" }],
  },
  dropdownContainer: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    marginTop: 4,
    zIndex: 1000,
    maxHeight: 300,
  },
  searchContainer: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  searchInputGroup: {
    marginBottom: 0,
  },
  dropdown: {
    flex: 1,
    minHeight: 50,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  selectedItem: {
    backgroundColor: "#e3f2fd",
  },
  disabledItem: {
    opacity: 0.5,
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  selectedItemText: {
    color: "#1976d2",
    fontWeight: "500",
  },
  disabledItemText: {
    color: "#999",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
  },
});

export default CustomDropdown;