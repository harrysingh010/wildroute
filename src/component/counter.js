import { View, Text, Button } from 'react-native'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset } from '../redux/Slice/counterSlice'
const counter = () => {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();
    return (
        <View>
            <Text>counter: {count} </Text>
            <Button title="Increment" onPress={() => dispatch(increment())} />
            <Button title="Decrement" onPress={() => dispatch(decrement())} />
            <Button title="Reset" onPress={() => dispatch(reset())} />

        </View>
    )
}

export default counter