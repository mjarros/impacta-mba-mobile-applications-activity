import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { NavigationProp, useNavigation, useRoute } from '@react-navigation/native';

import MyInput from '../components/MyInput';
import MyButton from '../components/MyButton';
import * as UserRepo from '../services/user.repo';
import theme from '../theme';

export default function UserPage() {

    const route = useRoute();
    const navigation = useNavigation<NavigationProp<any>>();

    const params = route.params as { id?: string } | undefined;
    const id = params?.id;

    const [name, setName] = React.useState('');
    const [login, setLogin] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');

    React.useEffect(() => {
        navigation.setOptions({ title: id ? 'Editar Usuário' : 'Novo Usuário' });

        if (id) {
            UserRepo.getUser(id).then(user => {
                if (user) {
                    setName(user.name);
                    setLogin(user.login);
                    setPassword(user.password);
                    setConfirmPassword(user.password);
                }
            });
        }
    }, [id]);

    async function save() {
        if (name.trim() === '' || login.trim() === '' || password === '') {
            Alert.alert('Preencha todos os campos!');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('As senhas não conferem!');
            return;
        }

        if (await UserRepo.existsLogin(login.trim(), id)) {
            Alert.alert('Já existe um usuário com este login!');
            return;
        }

        await UserRepo.save({ id, name: name.trim(), login: login.trim(), password });

        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <MyInput placeholder="Nome" value={name} setValue={setName} />
            <MyInput placeholder="Login" value={login} setValue={setLogin} />
            <MyInput placeholder="Senha" secure value={password} setValue={setPassword} />
            <MyInput placeholder="Confirmar Senha" secure value={confirmPassword} setValue={setConfirmPassword} />

            <MyButton title="Salvar" icon="save" onPress={save} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        alignItems: 'center',
        backgroundColor: theme.background,
    },
});
