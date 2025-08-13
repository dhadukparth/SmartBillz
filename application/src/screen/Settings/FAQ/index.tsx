import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import SettingsSection from "../../../components/Settings/ScreenSection";
import AppStatusBar from "../../../components/StatusBar";
import InputBox from "../../../components/ui/InputBox";
import { Caption, Label } from "../../../components/ui/Text";
import AppColors from "../../../constants/Colors";
import { faqCategories, faqData } from "../../../constants/Faq";
import { useTheme } from "../../../contexts/ThemeContext";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const FAQAccordion: React.FC<{ item: FAQItem; isLast: boolean }> = ({
  item,
  isLast,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.accordionContainer,
        isLast && { borderBottomWidth: 0 },
        {
          backgroundColor: theme.colors.background,
          borderBottomColor: theme.colors.border + 80,
        },
      ]}
    >
      <TouchableOpacity
        style={styles.accordionHeader}
        onPress={() => setIsExpanded(!isExpanded)}
      >
        <Caption
          style={[
            styles.questionText,
            {
              color: theme.colors.text,
            },
          ]}
        >
          {item.question}
        </Caption>
        <Ionicons
          name={isExpanded ? "chevron-up" : "chevron-down"}
          size={20}
          color={theme.colors.icon + 80}
        />
      </TouchableOpacity>
      {isExpanded && (
        <View
          style={[
            styles.accordionContent,
            {
              backgroundColor: theme.colors.border + 20,
            },
          ]}
        >
          <Label
            style={[
              styles.answerText,
              {
                color: theme.colors.text,
              },
            ]}
          >
            {item.answer}
          </Label>
        </View>
      )}
    </View>
  );
};

const FAQScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { theme } = useTheme();

  const filteredFAQs = faqData.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <AppStatusBar />
      <NormalHeader title="FAQ" />
      <ScrollView
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.body,
          },
        ]}
        contentContainerStyle={{ paddingVertical: 20 }}
      >
        <View style={{ marginHorizontal: 16 }}>
          <InputBox
            label=""
            placeholder="Search FAQs..."
            icon={{
              name: "search",
              size: 20,
              color: theme.colors.icon + 90,
            }}
            groupStyle={{ marginBottom: 14 }}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
        >
          {faqCategories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category
                  ? styles.selectedCategoryChip
                  : {
                      backgroundColor: theme.colors.background,
                      borderColor: theme.colors.border,
                    },
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Label
                style={[
                  selectedCategory === category &&
                    styles.selectedCategoryChipText,
                  {
                    color: theme.colors.text,
                  },
                ]}
              >
                {category}
              </Label>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <SettingsSection
          title={`Frequently Asked Questions (${filteredFAQs.length})`}
        >
          {filteredFAQs.map((item, index) => (
            <FAQAccordion
              key={item.id}
              item={item}
              isLast={filteredFAQs.length - 1 === index}
            />
          ))}
        </SettingsSection>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  categoryContainer: {
    paddingHorizontal: 16,
    marginBottom: 13,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  selectedCategoryChip: {
    backgroundColor: AppColors.AquaGreen,
    borderColor: AppColors.AquaGreen,
  },
  selectedCategoryChipText: {
    color: AppColors.White,
  },
  accordionContainer: {
    borderBottomWidth: 1,
    borderBottomColor: AppColors.SoftWhite,
  },
  accordionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  questionText: {
    flex: 1,
    color: AppColors.NavyBlue,
  },
  accordionContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: AppColors.SoftWhite,
  },
  answerText: {
    color: AppColors.SlateGray,
  },
});

export default FAQScreen;
