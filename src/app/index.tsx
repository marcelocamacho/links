import { colors } from '@/styles/colors';
import { MaterialIcons } from "@expo/vector-icons";
import { Alert, FlatList, Image, Linking, Modal, Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';

import { Categories } from '@/components/categories';
import { Link } from '@/components/link';
import { Option } from '@/components/option';
import { LinkStorage, linkStorage } from '@/storage/link-storage';
import { categories } from '@/utils/categories';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

export default function Index() {
    const [showModal, setShowModal] = useState(false);
    const [category, setCategory] = useState(categories[0].name);
    const [links, setLinks] = useState<LinkStorage[]>([])
    const [link, setLink] = useState<LinkStorage>({} as LinkStorage)


    async function getLinks() {
        try {
            const response = await linkStorage.get()

            const filtered = response.filter((link) => link.category === category)

            setLinks(filtered)
        } catch (error) {
            Alert.alert("Erro", "Não foi possível listar os links.")
        }
    }

    function handleDetail(selected: LinkStorage) {
        setShowModal(true)
        setLink(selected)
    }

    async function linkRemove() {
        try {
            await linkStorage.remove(link.id)
            getLinks()
            setShowModal(false)
        } catch (error) {
            Alert.alert("Erro", "Não foi possível remover")
            console.log(error)
        }
    }
    function handleRemove() {
        Alert.alert("Excluir", "Tem certeza se quer excluir o item?", [
            { style: "cancel", text: "Não" },
            { text: "Sim", onPress: linkRemove }
        ])
    }

    async function handleOpen(){
        let urlValid: boolean
        try {
            urlValid = await Linking.canOpenURL(link.url)

            if(urlValid){
                Alert.alert("Link", "Link inválido")
                return
            }
            await Linking.openURL(link.url)
            
            setShowModal(false)
        } catch (error) {
            Alert.alert("Erro","Não foi possível abrir o link!")
        }
    }

    useFocusEffect(
        useCallback(
            () => {
                getLinks()
            }, [category]
        )
    )

    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <Image source={require("@/assets/logo.png")} style={styles.logo} />
                <TouchableOpacity activeOpacity={0.4} onPress={() => router.navigate("/add")}>
                    <MaterialIcons name='add' size={32} color={colors.green[300]} />
                </TouchableOpacity>
            </View>

            <Categories onChange={setCategory} selected={category} />

            <FlatList
                data={links}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Link
                        name={item.name}
                        url={item.url}
                        onDetails={() => handleDetail(item)} />
                )}
                style={styles.links}
                contentContainerStyle={styles.linksContent}
                showsVerticalScrollIndicator={false}
            />

            <Modal transparent visible={showModal} animationType='slide'>
                <View style={styles.modal}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalCategory}>Cursos</Text>
                            <TouchableOpacity onPress={() => setShowModal(false)}>
                                <MaterialIcons
                                    name="close"
                                    size={20}
                                    color={colors.gray[400]} />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.modalLinkName}>{link.name}</Text>
                        <Text style={styles.modalUrl}>{link.url}</Text>

                        <View style={styles.modalFooter}>
                            <Option name='Excluir' icon='delete' variant='secondary' onPress={handleRemove}/>
                            <Option name='Abrir' icon='language' onPress={handleOpen}/>
                        </View>
                    </View>
                </View>

            </Modal>


        </View>
    );
}
