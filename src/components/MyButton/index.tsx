import { Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

import theme from '../../theme';
import styles from './styles';

type Props = {
    title: string
    icon: keyof typeof MaterialIcons.glyphMap
    onPress: () => void
};

export default function MyButton(props: Props) {
    return (
        <TouchableOpacity style={styles.button} onPress={props.onPress}>
            <MaterialIcons name={props.icon} size={22} color={theme.text} />
            <Text style={styles.title}>{props.title}</Text>
        </TouchableOpacity>
    );
}
