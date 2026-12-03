import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';

import MyInput from '../components/MyInput';
import MyButton from '../components/MyButton';
import * as UserRepo from '../services/user.repo';
import theme from '../theme';

export default function LoginPage() {

    const navigation = useNavigation<NavigationProp<any>>();

    const [login, setLogin] = React.useState('');
    const [password, setPassword] = React.useState('');

    async function signIn() {
        if (login.trim() === '' || password === '') {
            Alert.alert('Informe o login e a senha!');
            return;
        }

        const user = await UserRepo.authenticate(login.trim(), password);
        if (!user) {
            Alert.alert('Login ou senha inválidos!');
            return;
        }

        setLogin('');
        setPassword('');
        navigation.reset({ index: 0, routes: [{ name: 'users' }] });
    }

    return (
        <View style={styles.container}>
            <MyInput placeholder="Login" value={login} setValue={setLogin} />
            <MyInput placeholder="Senha" secure value={password} setValue={setPassword} />

            <MyButton title="Entrar" icon="login" onPress={signIn} />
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
