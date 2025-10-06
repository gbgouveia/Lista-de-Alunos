🎓 4️⃣ FlatList de Alunos
📘 Descrição

Este projeto apresenta uma lista de alunos com informações de nome, curso e nota, usando o componente FlatList e a componentização com Aluno.

🧰 Tecnologias utilizadas

React Native

JavaScript (Classes e Props)

FlatList

Componentização

StyleSheet

💡 Explicação do código

O componente App contém o estado com a lista de alunos, cada um com id, nome, curso e nota.

A FlatList itera sobre esses dados e utiliza o componente Aluno para exibir as informações formatadas.

O componente Aluno usa this.props.data para acessar e renderizar as propriedades.

O estilo utiliza fundo azul escuro e texto branco, com margens e bordas arredondadas para melhor visualização.

▶️ Como executar

Crie um novo projeto:

npx react-native init ListaAlunos


Substitua o conteúdo do App.js pelo código fornecido.

Execute o projeto com:

npx react-native run-android
