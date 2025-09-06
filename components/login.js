import { View, Text ,StyleSheet, TextInput, TouchableOpacity, Alert} from 'react-native'
import React, { useState } from 'react'






const login = ({navigation}) => {
    const [email , setEmail] = useState('');
const [password , setPassword] = useState('');
const handleLogin=()=>{
    Alert.alert("Login Info", `Email: ${email}\nPassword: ${password}`);
    setTimeout(()=>{
       navigation.navigate('api');
    },3000);
}
  return (
    <View style={styles.container}>
      <Text >Email :</Text> 
      <TextInput style={styles.input} value={email} onChangeText={setEmail} ></TextInput>
      <Text>password :</Text>
      <TextInput style={styles.input} value={password} secureTextEntry={true} onChangeText={setPassword}></TextInput>
      <TouchableOpacity style={styles.button} onPress={handleLogin}><Text>Login</Text></TouchableOpacity>
    </View>
  )
}

export default login

const styles = StyleSheet.create({
    container:{
        flex:1 , 
        justifyContent:"center",
        padding:20
    },
    input:{
         borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    marginVertical: 8,
    borderRadius: 5,
    },
    button: {
    backgroundColor: "grey",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 15,
  },
})