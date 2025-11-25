import { categories } from "@/utils/categories";
import { FlatList } from "react-native";
import { Category } from "../category";
import { styles } from "./styles";

export  function Categories(){
    return(
        <FlatList
          data = {categories}
          keyExtractor = {item => item.id}
          renderItem = { ({item}) => < Category name={item.name} icon={item.icon} isSelected={false}/> } // #item está desestruturado por isso está dentro do {}
          horizontal
          style={styles.container}
          contentContainerStyle={styles.content}
          showsHorizontalScrollIndicator={false}
          /> 

    )
}

