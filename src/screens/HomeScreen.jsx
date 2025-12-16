import {Image,Pressable,ScrollView,StyleSheet,Text,View,} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import recipes from '../data/recipes.js';
import RecipeCard from '../components/RecipeCard.jsx'

const HomeScreen = ({ navigation }) => {
  console.log(recipes);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'rgba(0, 0, 0, 1)' }}>
      <ScrollView>
        <View>
          <Text style={styles.title}>Günün Tarifleri</Text>
        </View>

        {/* Her bir ürünümüzü gösteren ve tıkladığımızda bizi tarif detay sayfasına yönlendiren tarif kartlarını ekrana basıyoruz */}
        
        {recipes.map((product, index) => (<RecipeCard key={index} item = {product} />))
        }
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: '900',
    color: 'white',

    textShadowColor: 'rgba(188, 1, 1, 1)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 4
  },

});
