import BasicKnopLumartil from '../NutaliLiutKompintens/BasicKnopLumartil';
import React, { useEffect, useState } from 'react';
import { ryriqiufonasats } from '../ryriqiufonasats';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CategoryCard from '../NutaliLiutKompintens/CategoryCard';
import { Image, View, Share, Text, Dimensions, TouchableOpacity, } from 'react-native';

const categories = [
    {
        title: 'Mathematics',
        image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/lessons/math.png'),
        textColor: '#095F79',
        color: '#4CBDDF',
        key: 'mathematics',
    },
    {
        image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/lessons/histry.png'),
        textColor: '#1F6608',
        title: 'History',
        color: '#61C440',
        key: 'history',
    },
    {
        textColor: '#831D7D',
        image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/lessons/inglsh.png'),
        title: 'English',
        key: 'english',
        color: '#F556EB',
    },
];
const statKeys = [
    { label: 'Stars collected', key: 'stars' },
    { label: 'Correct answers', key: 'correct' },
    { label: 'Wrong answers', key: 'wrong' },
    { label: 'Streak of correct answers', key: 'streak' }
];

export default function StactistcMuchCorrectStreak() {
    const { width, height } = Dimensions.get('window');
    const [activeIdx, setActiveIdx] = useState(0);
    const [stats, setStats] = useState<{ [key: string]: any }>({});
    const cardHeight = height * 0.07;
    const cardWidth = width * 0.61;

    // Розміри
    const cardPadding = width * 0.04;
    const statBoxHeight = height * 0.09;
    const statBoxMargin = height * 0.018;
    const statBoxRadius = width * 0.04;
    const statFontSize = width * 0.05;
    const statValueFontSize = width * 0.06;

    // Завантаження статистики
    useEffect(() => {
        (async () => {
            let loadedStats: { [key: string]: any } = {};
            for (const cat of categories) {
                try {
                    const val = await AsyncStorage.getItem(`stat_${cat.key}`);
                    loadedStats[cat.key] = val ? JSON.parse(val) : null;
                } catch {
                    loadedStats[cat.key] = null;
                }
            }
            setStats(loadedStats);
        })();
    }, []);

    const activeCat = categories[activeIdx];
    const activeStat = stats[activeCat.key];

    // Перевірка наявності хоча б одного значення
    const hasAnyStat = activeStat && statKeys.some(
        item => typeof activeStat[item.key] === 'number'
    );

    // Формування повідомлення для поширення
    const shareMessage = activeStat
        ? [
            `My stats in ${activeCat.title}:`,
            ...statKeys
                .filter(item => typeof activeStat[item.key] === 'number')
                .map(item => `${item.label}: ${activeStat[item.key]}`)
        ].join('\n')
        : '';

    return (
        <View style={{
            backgroundColor: 'transparent',
            flex: 1,
            justifyContent: 'flex-start',
            alignItems: 'center',
        }}>
            {/* Верхня панель з табами і стрілками */}
            <View style={{
                width: width * 0.95,
                marginTop: height * 0.04,
                marginBottom: height * 0.03,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
                {/* Ліва стрілка */}
                <TouchableOpacity disabled={activeIdx === 0} onPress={() => setActiveIdx(i => Math.max(0, i - 1))} style={{
                    opacity: activeIdx === 0 ? 0.3 : 1,
                }}>
                    <Image source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/swpleft.png')} style={{
                        width: cardHeight * 0.8, height: cardHeight * 0.8, resizeMode: 'contain'
                    }}
                    />
                </TouchableOpacity>
                {/* Аватар + таб */}
                <CategoryCard
                    key={activeCat.title}
                    props={{
                        ...activeCat,
                        width,
                        imageviewwidth: '25%',
                        cardHeight,
                        cardWidth,
                        height,
                    }}
                />
                {/* Права стрілка */}
                <TouchableOpacity
                    disabled={activeIdx === categories.length - 1}
                    onPress={() => setActiveIdx(i => Math.min(categories.length - 1, i + 1))}
                    style={{
                        opacity: activeIdx === categories.length - 1 ? 0.3 : 1,
                    }}>
                    <Image
                        source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/spriwtgh.png')}
                        style={{
                            width: cardHeight * 0.8,
                            height: cardHeight * 0.8,
                            resizeMode: 'contain'
                        }}
                    />
                </TouchableOpacity>
            </View>
            {/* Статистика */}
            <View style={{
                width: width * 0.93,
                alignItems: 'center',
            }}>
                {statKeys.map((item, idx) => (
                    <View key={item.key} style={{
                        alignItems: 'center',

                        backgroundColor: '#AD10A3',

                        borderRadius: statBoxRadius,

                        flexDirection: 'row',
                        height: statBoxHeight,
                        marginBottom: statBoxMargin,
                        borderColor: 'white',

                        paddingHorizontal: cardPadding,

                        width: '100%',

                        borderWidth: width * 0.004,

                        justifyContent: 'space-between',
                    }}>
                        <Text style={{
                            color: 'white', fontSize: statFontSize, fontFamily: ryriqiufonasats.runfyrtSedi, maxWidth: width * 0.5,
                            letterSpacing: 0.2,
                        }}>
                            {item.label}
                        </Text>
                        <View style={{
                            width: width * 0.25,
                            justifyContent: 'center',
                            borderRadius: statBoxRadius * 0.7,
                            alignItems: 'center',
                            paddingHorizontal: width * 0.016,
                            height: '68%',
                            backgroundColor: '#65065F',
                        }}>
                            <Text style={{
                                fontFamily: ryriqiufonasats.runfyrtSedi,
                                color: 'white',
                                textAlign: 'center',
                                letterSpacing: 1.5,
                                fontSize: statValueFontSize,
                            }} numberOfLines={1} adjustsFontSizeToFit>
                                {activeStat && typeof activeStat[item.key] === 'number'
                                    ? String(activeStat[item.key]).padStart(3, '0')
                                    : '---'}
                            </Text>
                        </View>
                    </View>
                ))}
            </View>
            {/* Share button */}
            {hasAnyStat && (
                <BasicKnopLumartil onPress={() => { Share.share({ message: shareMessage }); }}
                    rihyFntCon='Share'
                    somemrlubstls={{ alignSelf: 'center', bottom: height * 0.16, position: 'absolute',}}
                />
            )}
        </View>
    );
}
