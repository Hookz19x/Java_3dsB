import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    // A caixa principal que segura o app inteiro
    container: {
        flex: 1,
        backgroundColor: '#0F172A', // Fundo Dark Mode estiloso
    },

    /* --- 1. CABEÇALHO --- */
    header: {
        backgroundColor: '#1E293B',
        paddingTop: 50, // Espaço para a barra de bateria/hora do celular
        paddingBottom: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
    },
    headerTitle: {
        color: '#38BDF8', // Azul claro
        fontSize: 20,
        fontWeight: 'bold',
    },

    /* --- 2. MENU --- */
    menu: {
        flexDirection: 'row', // Coloca os itens um ao lado do outro
        justifyContent: 'space-around', // Espalha os itens por igual
        backgroundColor: '#1E293B',
        paddingVertical: 15,
    },
    menuItem: {
        color: '#F8FAFC',
        fontWeight: '600',
    },

    /* --- 3. CONTEÚDO --- */
    content: {
        flex: 1, // Faz o conteúdo empurrar o rodapé lá pra baixo
        padding: 20,
    },
    card: {
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 15,
        marginBottom: 20,
    },
    cardTitle: {
        color: '#F8FAFC',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    cardText: {
        color: '#94A3B8',
        marginTop: 10,
    },
    // Estilo padronizado para as imagens
    image: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        backgroundColor: '#334155', // Cor de fundo enquanto a imagem carrega
    },

    /* --- 4. RODAPÉ --- */
    footer: {
        backgroundColor: '#0F172A',
        padding: 20,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#334155',
    },
    footerText: {
        color: '#8d95a1',
        fontSize: 14,
    }
});