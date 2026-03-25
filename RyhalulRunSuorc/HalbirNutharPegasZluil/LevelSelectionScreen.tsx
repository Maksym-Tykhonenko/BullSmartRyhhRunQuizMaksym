import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Dimensions, Text, Image, TouchableOpacity, } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { ryriqiufonasats } from '../ryriqiufonasats';
import React, { useState, useEffect } from 'react';
import CategoryCard from '../NutaliLiutKompintens/CategoryCard';

const { width, height } = Dimensions.get('window');

interface LevelData {
    stars: number;
    unlocked: boolean;
}

interface LevelSelectionProps {
    category: {
        title: string;
        image: any;
        color: string;
        textColor: string;
        description: string;
    };
    onBack: () => void;
    onLevelSelect: (level: number) => void;
}

const TOTAL_LEVELS = 6;
const INITIAL_UNLOCKED_LEVELS = 3;

export default function LevelSelectionScreen({ category, onBack, onLevelSelect }: LevelSelectionProps) {
    const [levels, setLevels] = useState<LevelData[]>([]);

    useEffect(() => {
        loadLevelProgress();
    }, []);

    const loadLevelProgress = async () => {
        try {
            const key = `${category.title}_levels`;
            const stored = await AsyncStorage.getItem(key);

            if (stored) {
                setLevels(JSON.parse(stored));
            } else {
                const initialLevels = Array.from({ length: TOTAL_LEVELS }, (_, i) => ({
                    stars: 0,
                    unlocked: i < INITIAL_UNLOCKED_LEVELS
                }));
                setLevels(initialLevels);
                await AsyncStorage.setItem(key, JSON.stringify(initialLevels));
            }
        } catch (error) {
            console.error('Error loading level progress:', error);
        }
    };

    const handleLevelPress = (level: number) => {
        if (levels[level]?.unlocked) {
            onLevelSelect(level);
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'transparent' }}>
            <View style={{
                flexDirection: 'row', paddingHorizontal: width * 0.04, alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: height * 0.02,
                paddingTop: height * 0.01,
            }}>
                <TouchableOpacity onPress={onBack}>
                    <Image source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/swpleft.png')}
                        style={{ width: width * 0.14, height: width * 0.14, resizeMode: 'contain', }}
                    />
                </TouchableOpacity>
                <CategoryCard
                    isDetlOpnd={false}
                    anzstls={{ marginVertical: height * 0.01 }}
                    imagemult={1}
                    props={{
                        height, textColor: category.textColor, image: category.image,
                        title: category.title,
                        color: category.color, width, imageviewwidth: '30%',
                        cardWidth: width * 0.73, cardHeight: height * 0.16, description: category.description,
                    }}
                />
            </View>

            <ScrollView style={{ flex: 1 }}
                contentContainerStyle={{
                    paddingBottom: height * 0.25,
                    paddingHorizontal: width * 0.035,
                }}
                showsVerticalScrollIndicator={false}
            >


                {levels.map((levelData, index) => (
                    <LevelCard
                        unlocked={levelData.unlocked}
                        level={index + 1}
                        key={index}
                        stars={levelData.stars}
                        onPress={() => handleLevelPress(index)}
                    />
                ))}
            </ScrollView>
        </View>
    );
}

interface LevelCardProps {
    level: number;
    onPress: () => void;
    stars: number;
    unlocked: boolean;
}

function LevelCard({ level, stars, unlocked, onPress }: LevelCardProps) {
    return (
        <TouchableOpacity
        disabled={!unlocked}
            onPress={onPress}
            style={{
                height: height * 0.08,
                backgroundColor: '#AD10A3',
                borderRadius: width * 0.04,

                width: width * 0.93,

                borderColor: '#E9D274',


                marginTop: height * 0.015,

                paddingHorizontal: width * 0.05,

                flexDirection: 'row',



                alignItems: 'center',


                borderWidth: width * 0.007,

                opacity: unlocked ? 1 : 0.5,

            }}
        >
            <Text style={{
                fontFamily: ryriqiufonasats.runfyrtSedi,
                fontSize: width * 0.05,
                flex: 1,
                color: '#fff',
            }}>
                Level {level}
            </Text>

            {unlocked ? (
                <View style={{ flexDirection: 'row', gap: width * 0.02 }}>
                    {[1, 2, 3].map((starIndex) => (
                        <Image key={starIndex} source={
                                starIndex <= stars
                                    ? require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/grindanstr.png')
                                    : require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/nohavstar.png')
                            }  style={{  width: width * 0.07,
                                height: width * 0.07,
                            }}
                        />
                    ))}
                </View>
            ) : (
                <View style={{
                    gap: width * 0.02,
                    flexDirection: 'row',
                    backgroundColor: 'rgba(0,0,0,0.4)',
                    borderRadius: width * 0.04,
                    alignItems: 'center',
                    paddingHorizontal: width * 0.04,
                    height: '80%',
                }}>
                    <Image  source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/close.png')}
                        style={{
                            height: width * 0.08,
                            resizeMode: 'contain',
                            width: width * 0.08,
                        }}
                    />
                    <Text style={{
                        fontFamily: ryriqiufonasats.runfyrtSedi,
                        fontSize: width * 0.045,
                        color: '#fff',
                    }}>
                        Close
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );
}
