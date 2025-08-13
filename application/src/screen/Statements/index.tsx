import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NormalHeader } from "../../components/Header/index";
import { StatementList } from "../../components/Statement/StatementList";
import {
  TimePeriodFilter,
  timePeriods,
} from "../../components/Statement/TimePeriodFilter";
import AppStatusBar from "../../components/StatusBar";
import Loader from "../../components/ui/Loader";
import { useTheme } from "../../contexts/ThemeContext";
import { BillService } from "../../service/bill";
import { buildQueryString } from "../../utils";

const StatementsScreen: React.FC = () => {
  const { theme } = useTheme();
  const [activeFilter, setActiveFilter] = useState(timePeriods[0]);
  const [loading, setLoading] = useState(false);
  const [historyList, setHistoryList] = useState([]);

  const doFetchStatements = async () => {
    await BillService.statements({
      payload: {
        query: buildQueryString({
          start_date: activeFilter?.start,
          end_date: activeFilter?.end,
        }),
      },
      setLoading,
      onSuccess(data) {
        setHistoryList(data?.data);
      },
    });
  };

  useEffect(() => {
    doFetchStatements();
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

      <NormalHeader title="Statements" />
      <View style={{ paddingRight: 10 }}>
        <TimePeriodFilter
          selectPeriod={activeFilter}
          onPeriodSelect={(select) => {
            setActiveFilter(select);
          }}
        />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <StatementList statements={historyList} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statementContainer: {
    paddingHorizontal: 16,
  },
  content: {
    flex: 1,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default StatementsScreen;
