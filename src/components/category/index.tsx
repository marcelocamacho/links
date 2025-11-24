import { Pressable, PressableProps, Text } from "react-native"

import { colors } from "@/styles/colors"
import { MaterialIcons } from "@expo/vector-icons"
import { styles } from "./styles"

type Props = PressableProps & {
    name: string
    isSelected: boolean
    icon:keyof typeof MaterialIcons.glyphMap
}

export function Category(props: Props){

    const color = props.isSelected ? colors.green[300] : colors.gray[400]
    return(
        <Pressable>
            <MaterialIcons name={props.icon} size={16} color={colors.gray[400]} />
            <Text style={[styles.name, {color}]}>{props.name}</Text>
        </Pressable>
    )
}