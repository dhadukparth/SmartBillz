import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../../components/Header/index";
import {
  FilterTabs,
  historyFilters,
} from "../../../components/History/List/FilterTabs";
import { TransactionList } from "../../../components/History/List/TransactionList";
import AppStatusBar from "../../../components/StatusBar";
import Loader from "../../../components/ui/Loader";
import { H6 } from "../../../components/ui/Text";
import { useTheme } from "../../../contexts/ThemeContext";
import { BillService } from "../../../service/bill";
import { buildQueryString } from "../../../utils";

const BillHistoryScreen = () => {
  const { theme } = useTheme();
  const [activeFilter, setActiveFilter] = useState(historyFilters[0]);

  const [loading, setLoading] = useState(false);
  const [historyList, setHistoryList] = useState([]);

  const doFetchHistory = async () => {
    await BillService.history({
      payload: {
        query: buildQueryString({
          sort: activeFilter?.order,
          sortkey: activeFilter?.key,
        }),
      },
      setLoading,
      onSuccess(data) {
        setHistoryList(data?.data);
      },
    });
  };

  useEffect(() => {
    doFetchHistory();
  }, [activeFilter]);

  if (loading) {
    return (
      <View style={{ justifyContent: "center", alignItems: "center", flex: 1 }}>
        <Loader />
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.body }]}
    >
      <AppStatusBar />

      <NormalHeader title="Bill History" />

      {historyList?.length ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollViewContainer}
          showsVerticalScrollIndicator={false}
        >
          <FilterTabs
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
          <TransactionList transactions={historyList} />
        </ScrollView>
      ) : (
        <H6>History not found</H6>
      )}
    </SafeAreaView>
  );
};

export default BillHistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollViewContainer: {
    paddingVertical: 10,
  },
  scrollView: {
    flex: 1,
  },
  graphContainer: {
    paddingHorizontal: 10,
    marginVertical: 6,
  },
  label: {
    marginBottom: 2,
  },
  amountContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
});
