import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: 'https://cdn.readawrite.com/articles/3366/3365665/thumbnail/large.gif?1' }} 
        style={styles.photo}
      />
      <Text style={styles.name}>รชฏ ศรีแก้วช่วง</Text>
      <Text style={styles.ma}>เทคโนโลยีสารสนเทศ</Text>
      <Text style={styles.mj}>งานอดิเรก 1: ฟังเพลง</Text>
      <Text style={styles.mj}>งานอดิเรก 2: เล่นวอลเลย์บอล</Text>
      <Text style={styles.mj}>งานอดิเรก 3: เล่นเกมส์</Text>
      <Button title='อยากินข้าวครับ' onPress={() => Alert.alert('ขอตังค์ 20  ครับ 095-594-3009 พร้อมเพย์ ครับ')} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#def173',
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  mj: {
    fontSize: 18,
    color: 'brown',
    fontWeight: 'bold',
  },
  ma: {
    fontSize: 20  ,
    color: 'black',
  },

});