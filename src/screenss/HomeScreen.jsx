import { StyleSheet, Text, View, Image,TouchableOpacity} from
'react-native'

const HomeScreen = () => {
  return (
    <View style={styles.container} >
      <Text style={styles.logo}> Mini Dünya </Text>

      <Text style={styles.subtitle}>Eğlence ve öğrenme zamanı !</Text>

      <Image style={styles.image}/>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})