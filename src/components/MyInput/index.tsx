import { TextInput } from 'react-native';

import theme from '../../theme';
import styles from './styles';

type Props = {
    placeholder: string
    value?: string
    secure?: boolean
    setValue: (value: string) => void
};

export default function MyInput(props: Props) {
    return (
        <TextInput
            style={styles.input}
            placeholder={props.placeholder}
            placeholderTextColor={theme.textSecondary}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry={props.secure}
            value={props.value}
            onChangeText={v => props.setValue(v)}
        />
    );
}
