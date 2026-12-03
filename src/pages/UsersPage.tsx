import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';

import * as UserRepo from '../services/user.repo';
import { User } from '../models/user';
import theme from '../theme';

export default function UsersPage() {

    const navigation = useNavigation<NavigationProp<any>>();

    const [users, setUsers] = React.useState<User[]>([]);

    function fetchUsers() {
        UserRepo.getUsers().then(list => {
            setUsers(list);
        });
    }

    function logout() {
        navigation.reset({ index: 0, routes: [{ name: 'login' }] });
    }

    React.useEffect(() => {
        navigation.setOptions({
            headerRight: () => (
                <View style={styles.headerButtons}>
                    <TouchableOpacity onPress={logout} style={styles.headerButton}>
                        <MaterialIcons name="logout" size={24} color={theme.text} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('user')} style={styles.headerButton}>
                        <MaterialIcons name="person-add" size={24} color={theme.text} />
                    </TouchableOpacity>
                </View>
            ),
        });

        fetchUsers();

        return navigation.addListener('focus', fetchUsers);
    }, []);

    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('user', { id: item.id })}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.login}>{item.login}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: 10,
        backgroundColor: theme.background,
    },
    headerButtons: {
        flexDirection: 'row',
    },
    headerButton: {
        marginLeft: 20,
    },
    item: {
        paddingVertical: 12,
        paddingHorizontal: 25,
    },
    name: {
        fontSize: 16,
        color: theme.text,
    },
    login: {
        fontSize: 13,
        color: theme.textSecondary,
    },
});
