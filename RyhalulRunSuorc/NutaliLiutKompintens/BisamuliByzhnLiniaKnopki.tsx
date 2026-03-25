import React from 'react';
import {
    TouchableOpacity as Iuyfhsoojoi,

    Image as Ipsfdjpw,

    View as Iodsfpo,

    Dimensions as Iqodpsfnn,
    Text,
} from 'react-native';
import { ryriqiufonasats } from '../ryriqiufonasats';

const { width: hyrbfdsaw, height: qzuiratsmh } = Iqodpsfnn.get('window');

const btnArr = [
    {
        hymaneLociioto: 'Hun Iqurixz Qiziu Adn Mian',
        liconsmar: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/nizhnieknpoki/qihozem.png'),
        riscnTtle: 'Quiz',
    },
    {
        hymaneLociioto: 'Show How much Correct Streak and Stars',
        riscnTtle: 'Statistics',
        liconsmar: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/nizhnieknpoki/zigzagarro.png'),
    },
    {
        hymaneLociioto: 'Raed Bolog Posts',
        liconsmar: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/nizhnieknpoki/glob.png'),
        riscnTtle: 'Blog',
    },
    {
        hymaneLociioto: 'Circled Stars Around the Book',
        riscnTtle: 'Book',
        liconsmar: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/nizhnieknpoki/explrbook.png'),
    },
    {
        hymaneLociioto: 'May load wallprs and skins',
        riscnTtle: 'Market',
        liconsmar: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/nizhnieknpoki/marketplace.png'),
    },
];

type Props = {
    smarqrpgsnc: string;
    setCakitSmarPgnc: (val: any) => void;
};

const XyplonBar: React.FC<Props> = ({ smarqrpgsnc, setCakitSmarPgnc }) => (
    <Iodsfpo style={{
        alignSelf: 'center',
        zIndex: 10,
        position: 'absolute',
        backgroundColor: '#65065F',
        width: hyrbfdsaw * 0.91234,
        borderRadius: hyrbfdsaw * 0.05,
        alignItems: 'center',
        overflow: 'hidden',
        justifyContent: 'center',
        bottom: qzuiratsmh * 0.04,
        borderColor: '#460342',
        borderWidth: hyrbfdsaw * 0.005,
        height: hyrbfdsaw * 0.19,
    }}>
        <Iodsfpo style={{
            height: '100%',
            alignItems: 'center',
            width: '100%',
            justifyContent: 'space-around',
            flexDirection: 'row',
        }}>
            {btnArr.map((btn, idx) => (
                <Iuyfhsoojoi key={idx} onPress={() => setCakitSmarPgnc(btn.hymaneLociioto)} style={{
                    justifyContent: 'center',
                    borderColor: smarqrpgsnc === btn.hymaneLociioto ? '#E9D274' : '#460342',
                    height: qzuiratsmh * 0.071,
                    alignItems: 'center',
                    backgroundColor: smarqrpgsnc === btn.hymaneLociioto ? '#AD10A3' : 'transparent',
                    borderRadius: hyrbfdsaw * 0.04,
                    borderWidth: hyrbfdsaw * 0.005,
                    width: qzuiratsmh * 0.071,
                }}>
                    <Ipsfdjpw  source={btn.liconsmar}
                        style={{
                            width: hyrbfdsaw * 0.07,
                            tintColor: smarqrpgsnc === btn.hymaneLociioto ? 'white' : '#460342',
                            height: hyrbfdsaw * 0.07,
                        }}
                        resizeMode="contain"
                    />

                    {smarqrpgsnc === btn.hymaneLociioto && (
                        <Text style={{
                            textAlign: 'center',
                            color: 'white',
                            paddingHorizontal: hyrbfdsaw * 0.01,
                            fontSize: hyrbfdsaw * 0.03,
                            fontFamily: ryriqiufonasats.runfyrtSedi,
                        }} numberOfLines={1} adjustsFontSizeToFit>
                            {btn.riscnTtle}
                        </Text>
                    )}
                </Iuyfhsoojoi>
            ))}
        </Iodsfpo>
    </Iodsfpo>
);

export default XyplonBar;
