import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { Clock, People, Profile2User } from 'iconsax-react-nativejs';

const RecipeCard = ({ item }) => {
  const navigation = useNavigation();

  return (
    <Pressable
      // * Şüan her bir kartımız tıkladığımızda bizi aynı sayfaya yönlendiriyor, fakat bizim o sayfada hangi ürüne tıkladıysak o ürünün detayına erişebilmemiz gerekiyor.

      // ^ Bunun için tıkladığımız her ürünü birbirinden ayırt edebileceğimiz bir bilgi göndermemiz gerekiyor.

      // ? Sayfalar arası bilgi aktarımı parametre ile olur. React Navigation'da parametre vermek için navigation navigate 'den sonra bir nesne belirlenir ve içine parametre konur.

      // ! Dikkat edilmesi gereken bir husus bu tarz veri alışverişi ile gönderilebilecek veri türleri sınırlıdır (mesela fonksiyon veya obje göndermek) genellikle tavsiye edilmez. Bunun yerine göndereceğiniz nesnenin IDsini göndermek ve sonra o sayfada nesneyi tekrardan cekmek daha mantıklidır.

      onPress={() => navigation.navigate('RecipeScreen', {id: item.id})}
      style={styles.itemCard}
    >
      <Image source={item.image} style={styles.itemImage} />
      <View style={styles.detailsWrapper}>
        <Text style={styles.itemTitle}>{item.title}</Text>

        <View style={styles.detailsRight}>
          <View style={styles.detail}>
            <People size="24" color="gray" variant="TwoTone" />
            <Text style={styles.detailText}>{item.servings}</Text>
          </View>
          <View style={styles.detail}>
            <Clock size="24" color="gray" variant="Broken" />
            <Text style={styles.detailText}>{item.prepTime}dk</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  itemCard: {
    borderWidth: 5,
    borderRadius: 15,
    borderColor: 'rgba(0,0,0,0.15)',
    margin: 10,
    backgroundColor: 'rgb(255,255,255,1)',

    // shadow olarak başlayan özellikler sadece IOS'ta çalışır
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 3 },

    // elevation
    elevation: 5,
  },
  itemImage: {
    height: 200,
    width: '100%',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  itemTitle: {
    paddingHorizontal: 10,
    paddingBottom: 20,
    fontSize: 24,
    marginTop: 10,
    fontWeight: 800,
    color: 'rgba(79,79,70,1)',
  },
  detailsWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 15,
  },
  detailsRight: {
    flexDirection: 'row',
    gap: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  detailText: {
    fontSize: 16,
    fontWeight: 800,
    color: 'rgba(61, 61, 61, 1)',
  },
});

export default RecipeCard;
