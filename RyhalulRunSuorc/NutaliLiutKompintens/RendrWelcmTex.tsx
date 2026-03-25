import React from 'react';
import { useWindowDimensions, View, Text, Image, } from 'react-native';
import { ryriqiufonasats } from '../ryriqiufonasats';

export default function RendrWelcmTex() {
    const { width: riquw, height: lubisnh } = useWindowDimensions();

    return (
        <View style={{
            borderColor: 'white',
            justifyContent: 'flex-start',
            backgroundColor: '#AD10A3',
            height: lubisnh * 0.1,
            flexDirection: 'row',
            borderWidth: riquw * 0.005,
            alignSelf: 'center',
            borderRadius: riquw * 0.05,
            width: riquw * 0.910234,
            alignItems: 'center',
            padding: riquw * 0.025,
        }}>
            <Image source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/rogamalenki.png')}
                style={{
                    width: lubisnh * 0.075, borderRadius: riquw * 0.0375, height: lubisnh * 0.075,
                }}
                resizeMode="contain"
            />
            <Text style={{
                fontSize: riquw * 0.048,
                marginLeft: riquw * 0.035,
                color: 'white',
                width: riquw * 0.61,
                fontFamily: ryriqiufonasats.runfyrtMedi,
            }}>
                Welcome to BullSmart: Ryhh Run Quiz
            </Text>
        </View>
    );
}
