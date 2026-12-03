import { StyleSheet } from 'react-native';

import theme from '../../theme';

export default StyleSheet.create({
    button: {
        width: '90%',
        marginTop: 25,
        paddingVertical: 10,
        borderRadius: 4,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.primary,
    },
    title: {
        marginLeft: 8,
        fontSize: 15,
        color: theme.text,
    },
});
