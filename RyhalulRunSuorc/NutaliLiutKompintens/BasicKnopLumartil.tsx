const { width, height } = Usimneis.get('window');
import FiveCOlorsOfGdloGardin from './FiveCOlorsOfGdloGardin';
import { ryriqiufonasats } from '../ryriqiufonasats';
import { TouchableOpacity as ToghyZonPrs, Dimensions as Usimneis, Text as Ttl, GestureResponderEvent, Image } from 'react-native';
import React from 'react';

interface AtmarqiActsKnuntProps {
    drgSizOfTtl?: number;
    somemrlubstls?: object;
    onPress: (event: GestureResponderEvent) => void;
    opacity?: number;
    rihyFntCon: string;
    disabled?: boolean;
    isBook?: boolean | undefined;
}

const BasicKnopLumartil: React.FC<AtmarqiActsKnuntProps> = ({
    disabled = false,
    rihyFntCon,
    drgSizOfTtl = width * 0.053,
    somemrlubstls,
    onPress,
    opacity = 1,
    isBook = false,
}) => {

    return (
        <ToghyZonPrs activeOpacity={0.8} disabled={disabled} onPress={onPress}
            style={[{
                justifyContent: 'center',
                width: width * 0.75,
                overflow: 'hidden',
                height: height * 0.084,
                gap: isBook ? width * 0.019 : 0,
                borderRadius: width * 0.04777,
                flexDirection: 'row',
                alignItems: 'center',
            }, somemrlubstls]} >
            <FiveCOlorsOfGdloGardin />
            <Ttl style={[{
                color: '#000000',
                opacity,
                textAlign: 'center',
                fontFamily: ryriqiufonasats.runfyrtSedi,
                letterSpacing: 1,
            }, { fontSize: drgSizOfTtl ? drgSizOfTtl : width * 0.064, }]} numberOfLines={1} adjustsFontSizeToFit>
                {rihyFntCon}
            </Ttl>

            {isBook && (
                <Image source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/bookraed.png')} style={{ height: height * 0.05, width: height * 0.05,}}
                    resizeMode='contain'
                />
            )}
        </ToghyZonPrs>
    );
};

export default BasicKnopLumartil;