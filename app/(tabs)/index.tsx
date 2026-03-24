import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';

// Importando o nosso arquivo de estilos separado!
import { styles } from '@/utils/global';

export default function Home() {
  return (
    <View style={styles.container}>

      {/* 1. CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meu Primeiro APP ETE</Text>
      </View>

      {/* 2. MENU */}
      <View style={styles.menu}>
        <Text style={styles.menuItem}>🔥 Youtube</Text>
        <Text style={styles.menuItem}>🍿 Filmes</Text>
        <Text style={styles.menuItem}>🎧 Músicas</Text>
      </View>

      {/* 3. CONTEÚDO PRINCIPAL (Permite rolar a tela) */}
      <ScrollView style={styles.content}>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Imagem Local (Pasta Assets)</Text>
          {/* Exemplo de Imagem Local */}
          <Image
            source={require('@/assets/upload/ete-logo.png')}
            style={styles.image}
            resizeMode="contain"
          />
          <Text style={styles.cardText}>Essa logo está salva dentro do nosso projeto!</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Imagem Remota (Internet)</Text>
          {/* Exemplo de Imagem Remota (URL) */}
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop' }}
            style={styles.image}
            resizeMode="cover"
          />
          <Text style={styles.cardText}>Essa imagem de setup gamer está vindo direto da web.</Text>
        </View>

      </ScrollView>

      {/* 4. RODAPÉ */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Criado por ETE Limoeiro</Text>
      </View>

    </View>
  );
}