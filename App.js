import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { JournalProvider } from './src/context/JournalContext';
import HomeScreen from './src/screens/HomeScreen';
import JournalScreen from './src/screens/JournalScreen';
import * as eva from '@eva-design/eva';
import { ApplicationProvider } from '@ui-kitten/components';
import {defualt as mapping} from "./mapping.json";

const Stack = createStackNavigator();

const App = () => {
    
    return (
        <ApplicationProvider {...eva} theme={eva.light} customMapping={mapping}>
            <JournalProvider>
                <NavigationContainer>
                    <Stack.Navigator
                        initialRouteName="Home"
                        screenOptions={{
                            headerStyle: {
                                backgroundColor: 'black',
                            },
                            headerTintColor: '#fff',
                            headerTitleStyle: {
                                fontWeight: 'bold',
                            },
                        }}
                    >
                        <Stack.Screen
                            name="Home"
                            component={HomeScreen}
                            options={{ 
                                title: 'ASTROREFLECT HOROSCOPE', 
                                headerTitleStyle:{
                                    color:'white', 
                                    fontWeight: '500',
                                }
                            }}
                        />
                        <Stack.Screen
                            name="Journal"
                            component={JournalScreen}
                            options={{ 
                                title: 'ASTROREFLECT JOURNAL', 
                                headerTitleStyle:{
                                    color:'white', 
                                    fontWeight: 'bold',
                                    
                                }, 
                                headerTintColor:'white'
                            }}
                        />
                    </Stack.Navigator>
                </NavigationContainer>
            </JournalProvider>
        </ApplicationProvider>
    );
};

export default App;

