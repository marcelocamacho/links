import { colors } from '@/styles/colors';
import { MaterialIcons } from "@expo/vector-icons";
import { FlatList, Image, Modal, Text, TouchableOpacity, View } from 'react-native';
import styles from './styles';

import { Categories } from '@/components/categories';
import { Link } from '@/components/link';
import { Option } from '@/components/option';
import { categories } from '@/utils/categories';
import { router } from 'expo-router';

export default function Index() {
    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <Image source={require("@/assets/logo.png")} style={styles.logo} />
                <TouchableOpacity activeOpacity={0.4} onPress={() => router.navigate("/add")}>
                    <MaterialIcons name='add' size={32} color={colors.green[300]} />
                </TouchableOpacity>
            </View>

            {/* <Category name={categories[0].name} icon={categories[0].icon}  isSelected />
            <Category name={categories[1].name} icon={categories[1].icon} isSelected={false}/>
            <Category name={categories[2].name} icon={categories[2].icon} isSelected={false}/> */}

            <Categories onChange={()=> console.log("clicou")} selected={categories[0].name}/>



            <FlatList
                data={["1", "2", "3", "4", "5", "6"]}
                keyExtractor={(item) => item}
                renderItem={() => (
                    <Link
                        name="Rocketseat"
                        url="https://www.rocketseat.com.br"
                        onDetails={() => console.log("Clicou!")} />
                )}
                style={styles.links}
                contentContainerStyle={styles.linksContent}
                showsVerticalScrollIndicator={false}
            />

            <Modal transparent visible={false}>
                <View style={styles.modal}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalCategory}>Cursos</Text>
                            <TouchableOpacity>
                                <MaterialIcons
                                  name="close"
                                  size={20}
                                  color={colors.gray[400]} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.modalLinkName}>Rocketseat</Text>
                        <Text style={styles.modalUrl}>https://rocketseat.com.br</Text>
                        <View style={styles.modalFooter}>
                            <Option name='Excluir' icon='delete' variant='secondary'/>
                            <Option name='Abrir' icon='language'/>
                        </View>
                    </View>
                </View>

            </Modal>


        </View>
    );
}
