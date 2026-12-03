import { StyleSheet } from 'react-native';

import theme from '../../theme';

export default StyleSheet.create({
    input: {
        width: '100%',
        paddingVertical: 12,
        paddingHorizontal: 4,
        marginTop: 10,
        fontSize: 16,
        color: theme.text,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
    },
});
