import React, { Component } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      alunos: [
        { id: '1', nome: 'Ana', curso: 'React Native', nota: 9.5 },
        { id: '2', nome: 'Carlos', curso: 'Python', nota: 8.0 },
        { id: '3', nome: 'Mariana', curso: 'Banco de Dados', nota: 7.8 },
        { id: '4', nome: 'Lucas', curso: 'Ciência de Dados', nota: 9.0 },
      ],
    };
  }

  render() {
    return (
      <View style={styles.container}>
        <FlatList
          data={this.state.alunos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Aluno data={item} />}
        />
      </View>
    );
  }
}

class Aluno extends Component {
  render() {
    return (
      <View style={styles.caixa}>
        <Text style={styles.texto}>Nome: {this.props.data.nome}</Text>
        <Text style={styles.texto}>Curso: {this.props.data.curso}</Text>
        <Text style={styles.texto}>Nota: {this.props.data.nota}</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  caixa: {
    backgroundColor: '#003366',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  texto: {
    color: '#FFF',
    fontSize: 18,
  },
});

export default App;
