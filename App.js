import React, { useMemo, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function App() {
  const [salary, setSalary] = useState("");
  const [expense, setExpense] = useState("");
  const [goal, setGoal] = useState("");

  const data = useMemo(() => {
    const s = Number(salary) || 0;
    const e = Number(expense) || 0;
    const g = Number(goal) || 0;

    const monthlySave = Math.max(s - e, 0);
    const months =
      monthlySave > 0 && g > 0
        ? Math.ceil(g / monthlySave)
        : 0;

    const years = Math.floor(months / 12);
    const remainMonths = months % 12;

    const percent =
      g > 0 ? Math.min((monthlySave / g) * 100, 100) : 0;

    return {
      monthlySave,
      months,
      years,
      remainMonths,
      percent,
    };
  }, [salary, expense, goal]);

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        💰 Yığım Kalkulyatoru
      </Text>

      <TextInput
        placeholder="Maaş"
        placeholderTextColor="#999"
        keyboardType="numeric"
        style={styles.input}
        value={salary}
        onChangeText={setSalary}
      />

      <TextInput
        placeholder="Aylıq xərc"
        placeholderTextColor="#999"
        keyboardType="numeric"
        style={styles.input}
        value={expense}
        onChangeText={setExpense}
      />

      <TextInput
        placeholder="Hədəf məbləği"
        placeholderTextColor="#999"
        keyboardType="numeric"
        style={styles.input}
        value={goal}
        onChangeText={setGoal}
      />

      <View style={styles.card}>

        <Text style={styles.label}>
          Aylıq yığım
        </Text>

        <Text style={styles.value}>
          {data.monthlySave} ₼
        </Text>

        <Text style={styles.label}>
          Lazım olan ay
        </Text>

        <Text style={styles.value}>
          {data.months}
        </Text>

        <Text style={styles.label}>
          Təxminən
        </Text>

        <Text style={styles.value}>
          {data.years} il {data.remainMonths} ay
        </Text>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,

backgroundColor:"#0F172A",
padding:20,
justifyContent:"center"
},

title:{
fontSize:12,
fontWeight:"700",
color:"white",
marginBottom:30,
textAlign:"center"
},

input:{
backgroundColor:"white",
padding:16,
borderRadius:15,
fontSize:18,
marginBottom:15
},

card:{
backgroundColor:"#1E293B",

padding:20,
borderRadius:20,
marginTop:20
},

label:{
  maxWidth: "250px",
  
color:"#94A3B8",
fontSize:16,
marginTop:15
},

value:{
color:"white",
fontSize:28,
fontWeight:"bold"
}

});