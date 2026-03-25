import Fintor from '../NutaliLiutKompintens/RendrWelcmTex';
import React, { useState as useZyq } from 'react';
import Blimzo from '../NutaliLiutKompintens/BasicKnopLumartil';
import { ryriqiufonasats } from '../ryriqiufonasats';
import { useNavigation as useNavix } from '@react-navigation/native';
const FROZKEY = 'bsm-77q2-xyw8-krzplqvtr-';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    Image,
    View as Box,
    useWindowDimensions as useDims,
    SafeAreaView,
    Image as Pic,
} from 'react-native';
import welcTextArr from '../BizuqartHyriAsest/texteshylwecl';
import { Text } from 'react-native-gesture-handler';

export default function HualryWlcmUqiNuramt() {
    const navix = useNavix();
    const { width: wDim, height: hDim } = useDims();
    const [stepIdx, setStepIdx] = useZyq(0);

    const imgArr = [
        require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/onlcoweu/running.png'),
        require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/onlcoweu/checkiamcool.png'),
        require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/onlcoweu/showstars.png'),
    ];

    const handleNext = async () => {
        if (stepIdx < imgArr.length - 1) {
            setStepIdx(val => val + 1);
        } else {
            try {
                await AsyncStorage.setItem(FROZKEY, 'zorked');
            } catch (err) {
                if (__DEV__) console.warn('HualryWlcmUqiNuramt::fail', err);
            }
            navix.replace?.('LartiConraperwNurihau');
        }
    };

    const currentImg = imgArr[stepIdx];

    return (
        <Box style={{ alignItems: 'center', width: wDim, height: hDim, flex: 1 }}>
            <SafeAreaView />
            <Pic style={{ position: 'absolute', height: hDim,width: wDim, }}
                source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/finoofappstrapp.png')}
                resizeMode="cover"
            />

            <Fintor/>
            <Image style={{ width: wDim * 0.7, height: hDim * 0.35, marginVertical: hDim * 0.035 }}
                source={currentImg}
                resizeMode="contain"
            />

            <Box style={{
                width: wDim * 0.910234,
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
            }}>
                <Text style={{ textAlign: 'center', color: '#E9D274', fontFamily: ryriqiufonasats.runfyrtSedi, fontSize: wDim * 0.057, }}>
                    {welcTextArr[stepIdx].title}
                </Text>

                <Text style={{
                    textAlign: 'center',
                    marginTop: hDim * 0.019,
                    fontFamily: ryriqiufonasats.runfyrtMedi,
                    fontSize: wDim * 0.04,
                    color: 'white',
                }}>
                    {welcTextArr[stepIdx].description}
                </Text>
            </Box>
            <Blimzo drgSizOfTtl={wDim * 0.059} onPress={handleNext} rihyFntCon={stepIdx === imgArr.length - 1 ? 'Go now' : stepIdx === 0 ? 'Next' : 'Continue'}
                somemrlubstls={{
                    bottom: hDim * 0.05,
                    alignSelf: 'center',
                    position: 'absolute',
                }}
            />
        </Box>
    );
};
