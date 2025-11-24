import { colors } from '@/styles/colors';
import { MaterialIcons } from "@expo/vector-icons";
import { Image, TouchableOpacity, View } from 'react-native';
import styles from './styles';

import { Category } from '@/components/category';

export default function Index() {
    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <Image source={require("@/assets/logo.png")} style={styles.logo} />
                <TouchableOpacity activeOpacity={0.4}>
                    <MaterialIcons name='add' size={32} color={colors.green[300]} />
                </TouchableOpacity>
            </View>

            <Category name="Projetos" icon="code"  isSelected />
            <Category name="Site" icon="language" isSelected={false}/>
            <Category name="Video" icon="movie" isSelected={false}/>
        </View>
    );
}
