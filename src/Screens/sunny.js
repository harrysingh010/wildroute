import { Provider } from "react-redux";
import { Store } from '../redux/Store/Store';
import Counter from '../component/counter';

const Myapp = () => {
    return (
        <Provider store={Store}>
            <Counter />
        </Provider>
    );
};

export default Myapp;