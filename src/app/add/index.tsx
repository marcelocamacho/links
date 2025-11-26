import { Button } from "@/components/button";
import { Categories } from "@/components/categories";
import { Input } from "@/components/input";
import { colors } from "@/styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";


export default function Add() {
    const [category, setCategory] = useState("")
    const [name, setName] = useState("")
    const [url, setUrl] = useState("")
    function handleAdd(){
        console.log({name, url})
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
            <Categories />
            <View style={styles.form}>
                <Input placeholder="Nome" autoCorrect={false} onChangeText={(value) => setName(value)}/>
                <Input placeholder="Url" autoCorrect = {false} onChangeText={(value) => setUrl(value)}/>
                <Button title="Adicionar" onPress={handleAdd} />
            </View>
           
        </View>
    )
}