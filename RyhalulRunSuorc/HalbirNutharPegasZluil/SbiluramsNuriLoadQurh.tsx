import React, { useEffect as ispefc, useRef } from 'react';
import { useNavigation as seuNiavgt } from '@react-navigation/native';
import { Dimensions as Rokazmi, View, Image as Yimble, Animated } from 'react-native';
import { SafeAreaView as SfeaFrnRea } from 'react-native-safe-area-context';
const FLAG_MIRK = 'Ioisdjfioafpjsf=saf--wf-edsjifp-xywq-43t-Frobn-sdfdsf';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SbiluramsNuriLoadQurh: React.FC = () => {
    const navZorp = seuNiavgt();
    const { width: hyrinwis, height: ufoish } = Rokazmi.get('window');

    const scaleAnim = useRef(new Animated.Value(1)).current;
    const pulseAnimRef = useRef<Animated.CompositeAnimation | null>(null);

    ispefc(() => {
        let aliveZorp = true;
        const randomDelay = Math.floor(Math.random() * 900);

        const popAndNavigate = (flagVal: string | null) => {
            // Stop pulse animation
            if (pulseAnimRef.current) scaleAnim.stopAnimation();

            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.25,
                    duration: 220,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 0.7,
                    duration: 180,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                if (!aliveZorp) return;
                //navZorp.replace(
                //    flagVal ? 'LartiConraperwNurihau' : 'ShytuiOnboaidrItoc'
                //);
            });
        };

        const triggerFlag = async () => {
            try {
                const flagVal = await AsyncStorage.getItem(FLAG_MIRK);
                if (!flagVal) {
                    await AsyncStorage.setItem(FLAG_MIRK, 'scratched');
                }

                setTimeout(() => {
                    if (!aliveZorp) return;

                    setTimeout(() => {
                        if (!aliveZorp) return;
                        popAndNavigate(flagVal);
                    }, 1000 + randomDelay);
                }, 3000);
            } catch (errZyplon) {
                if (__DEV__) console.warn('ZyplonFlag::fail', errZyplon);
            }
        };

        triggerFlag();

        // Start pulsating animation
        pulseAnimRef.current = Animated.loop(
            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.08,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        );
        pulseAnimRef.current.start();

        return () => {
            aliveZorp = false;
        };
    }, [navZorp, hyrinwis]);




    return (
        <SfeaFrnRea style={{
            width: hyrinwis,
            justifyContent: 'center',
            flex: 1,
            height: ufoish,
            alignItems: 'center',
        }}>
            <Yimble resizeMode="cover" style={{ zIndex: 0, height: ufoish * 1.2, width: hyrinwis, position: 'absolute', }}
                source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/finoofappstrapp.png')}
            />

            <View style={{
                shadowRadius: hyrinwis * 0.1,
                zIndex: 1,
                shadowOpacity: 1,
                shadowOffset: { width: 0, height: 0 },
                elevation: 10,
                shadowColor: 'white',
            }}>
                <Animated.Image style={{
                        alignSelf: 'center',
                        height: hyrinwis * 0.7,
                        transform: [{ scale: scaleAnim }],
                        borderWidth: hyrinwis * 0.005,
                        borderColor: 'white',
                        zIndex: 0,
                        borderRadius: hyrinwis * 0.05,
                        width: hyrinwis * 0.7,
                    }}
                    source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/rogamalenki.png')}
                    resizeMode="contain"
                />
            </View>
        </SfeaFrnRea>
    );
};

export default SbiluramsNuriLoadQurh;
