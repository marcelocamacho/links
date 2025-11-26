import { Button } from "@/components/button";
import { Categories } from "@/components/categories";
import { Input } from "@/components/input";
import { colors } from "@/styles/colors";
import { categories } from "@/utils/categories";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";


export default function Add() {
    const [category, setCategory] = useState(categories[0].name)
    const [name, setName] = useState("")
    const [url, setUrl] = useState("")
    function handleAdd(){
        if(!category){
            return Alert.alert("Categoria", "Selecione a categoria")
        }
        if(!name.trim()){
            return Alert.alert("Nome", "Informe o nome")
        }
        if(!url.trim()){
            return Alert.alert("Url", "Informe a Url")
        }
        console.log({name, url, category})
    }
    
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <MaterialIcons name="arrow-back" size={32} color={colors.gray[200]} />
                </TouchableOpacity>
                <Text style={styles.title}>Novo</Text>
            </View>
            <Text style={styles.label}>Selecione uma categoria</Text>
            <Categories onChange={setCategory} selected={category}/>
            <View style={styles.form}>
                <Input placeholder="Nome" autoCorrect={false} onChangeText={(value) => setName(value)}/>
                <Input placeholder="Url" autoCorrect = {false} onChangeText={(value) => setUrl(value)}/>
                <Button title="Adicionar" onPress={handleAdd} />
            </View>
           
        </View>
    )
}