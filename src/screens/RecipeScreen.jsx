import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import recipes from '../data/recipes';
import { ArrowLeft, Cd, Clock, People, Profile2User, RecordCircle } from 'iconsax-react-nativejs';
import { useNavigation } from '@react-navigation/native';

const RecipeScreen = ({ route, navigation }) => {
  // ^ Diğer sayfalarda bize gönderilen parametrelere erişebilmek için "route" nesnesini kullanırız.

  // * Burada diğer sayfalardan RecipeScreen'e "id" ismiyle gönderilmiş parametreyi aldık ve "id" adında bir değişkende tuttuk
  const id = route.params.id;

  // ^ recipes(tarifler) dizisi içerisinde öyle bir tarif arıyoruz(find) ki bize gönderilen id parametresiyle tarifin id'si aynı olsun. Bulduktan sonra bunu "recipe" değişkeninde tut.

  const recipe = recipes.find(item => item.id == id);

  // sonrasında bu recipe değiskenini kullanarak tarifimizin bütün verilerine erişim sağlayabiliriz.

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'rgba(169, 48, 48, 1)' }}>
      {/* resim kapsayıcısı */}
      <View style={{ position: 'relative' }}>
        <Image source={recipe.image} style={styles.image} resizeMode="cover" />

        {/* resmin üstünde yüzen buton */}
        <TouchableOpacity
          style={styles.floatBtn}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size="30" color="white"  />
        </TouchableOpacity>
      </View>
      {/* ürün ismi */}
      <Text style={styles.recipeName}>{recipe.title}</Text>
      {/* Geri kalan detay alanlanı */}
      <ScrollView style={{ flex: 1 }}>
        {/* ürün açıklaması */}
        <Text style={styles.description}>{recipe.description}</Text>

        {/* kaç kişilik ve hazırlanış süresi kutucukları */}

        <View style={styles.detailBoxContainer}>
          <View style={styles.detailBox}>
            <People size="24" color="rgba(141, 141, 141, 1)" variant="TwoTone" />
            <Text style={styles.detailText}>{recipe.servings}</Text>
          </View>

          <View style={styles.detailBox}>
            <Clock size="24" color="rgba(141, 141, 141, 1)"  variant="Broken" />
            <Text style={styles.detailText}>{recipe.prepTime} dk</Text>
          </View>
        </View>

        <View>
          <Text style={styles.ingredienTitle}>Gerekli Malzemeler</Text>

          {recipe.ingredients.map(item => (
            <View key={item} style={styles.ingredientDetail}>
              <Cd size="13" color='rgba(210, 210, 210, 1)' variant="Bulk"/>
              <Text style={styles.ingredientText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default RecipeScreen;

const styles = StyleSheet.create({
  image: {
    width: Dimensions.get('screen').width,
    height: Dimensions.get('screen').height * 0.25,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    borderWidth: 5,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  floatBtn: {
    position: 'absolute',
    top: 10,
    left: 10,
    borderWidth: 3,
    borderRadius: '50%',
    borderColor: 'white',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 3,
  },
  recipeName: {
    fontSize: 30,
    color: 'rgba(195, 195, 195, 1)',
    fontWeight: 600,
    textAlign: 'center',
    padding: 10,
    borderBottomWidth: 2,
    borderColor: 'rgba(160, 160, 160, 1)',
    marginLeft: 50,
    marginRight: 50,
  },
  description: {
    fontSize: 17,
    textAlign: 'justify',
    marginTop: 20,
    marginLeft: 30,
    marginRight: 30,
    color: 'rgba(210, 210, 210, 1)',
  },
  detailBoxContainer: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: '22%',
    marginTop: 30,
  },
  detailBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    backgroundColor: 'rgba(34, 34, 34, 0.82)',
    flex: 1,
    padding: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: 'white',
  },
  detailText: {
    color: '#ff8965a9',
    fontSize: 24,
  },
  ingredienTitle: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 600,
    color: 'rgba(195, 195, 195, 1)',

    textAlign: 'center',
    padding: 10,
    borderBottomWidth: 2,
    borderColor: 'rgba(160, 160, 160, 1)',
    marginLeft: 50,
    marginRight: 50,
    marginVertical: 15,
  },
  ingredientText:{
    color: 'rgba(210, 210, 210, 1)',
    marginVertical: 5,
    textTransform: 'capitalize'
  },
  ingredientDetail:{
    flexDirection: 'row', 
    alignItems: 'center',
    gap: 5, 
    paddingLeft:30
  }
});

