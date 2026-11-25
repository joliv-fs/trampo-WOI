import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import Chip from './components/Chip';
import CardProfissional from './components/CardProfissional';
import { VERDE_ESCURO, FUNDO } from './components/cores';

export default function ProfissionaisScreen() {
    const [profissionais, setProfissionais] = useState([]);
    const [paginaAtual, setPaginaAtual] = useState(0);
    const [ultimaParagina, setUltimaPagina] = useState(true);
    const [totalElementos, setTotalElementos] = useState(0);

    const [carregando, setCarregando] = useState(true);
    const [carregandoMais, setCarregandoMais] = useState(false);
    const [erro, setErro] = useState(false);

    const [busca, setBusca] = useState('');
    const [disponibilidade, setDisponibilidade] = useState('TODOS');
    const [especialidade, setEspecialidade] = useState('TODOS');

    const requisicaoAtual = useRef(0);

    async function carregarPagina(numeroPagina) {
        requisicaoAtual.
        
    }




}