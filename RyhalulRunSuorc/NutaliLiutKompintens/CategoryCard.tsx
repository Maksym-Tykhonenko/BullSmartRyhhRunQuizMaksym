import { ryriqiufonasats } from '../ryriqiufonasats';
import React from 'react';
import { Image, Text, View, } from 'react-native';

export default function CategoryCard({ props, isDetlOpnd, anzstls, imagemult }: { props: any, isDetlOpnd: boolean | undefined, anzstls: any, imagemult: number }) {
    const {
        imageHeight,
        textColor,
        image,
        numberOfLines,
        description,
        title,
        width,
        color,
        height,
        cardHeight,
        flexDirection,
        imageBorderRadius,
        textBorderRadius,
        cardWidth,
    } = props;

    const borderRadius = width * 0.04;
    const borderWidth = width * 0.007;
    const imageBoxWidth = props.imageviewwidth || cardWidth * 0.36;
    const imageSize = cardHeight * 0.8 * (imagemult || 1);
    const gap = width * 0.01;

    const actualFlexDirection = flexDirection || (!isDetlOpnd ? 'row' : undefined);
    const actualImageHeight = imageHeight || (actualFlexDirection === 'column' ? cardHeight * 0.5 : cardHeight);

    return (
        <View style={[{
            height: cardHeight,
            borderRadius,
            justifyContent: 'space-between',
            width: cardWidth,
            alignItems: 'stretch',
            marginTop: !description && !anzstls?.marginVertical ? 0 : anzstls?.marginVertical ? undefined : height * 0.01,
            flexDirection: actualFlexDirection,
        }, anzstls]}>
            {/* Image section */}
            <View style={{
                borderTopRightRadius: imageBorderRadius?.topRight ?? (actualFlexDirection === 'column' ? borderRadius : 0),
                width: actualFlexDirection === 'column' ? cardWidth : imageBoxWidth,
                borderWidth,
                height: actualImageHeight,
                alignItems: 'center',
                borderTopLeftRadius: imageBorderRadius?.topLeft ?? (actualFlexDirection === 'column' ? borderRadius : borderRadius),
                overflow: 'hidden',
                justifyContent: 'center',
                borderBottomRightRadius: imageBorderRadius?.bottomRight ?? 0,
                backgroundColor: color ? color : '#AD10A3',
                borderColor: '#E9D274',
                borderBottomLeftRadius: imageBorderRadius?.bottomLeft ?? (actualFlexDirection === 'column' ? 0 : borderRadius),
            }}>
                <Image source={image} style={{
                    height: numberOfLines ? '100%' : imageSize,
                    resizeMode: numberOfLines ? 'cover' : 'contain',
                    width: numberOfLines ? '100%' : imageSize,
                }} />
            </View>
            {/* Text section */}
            <View style={{
                borderBottomRightRadius: textBorderRadius?.bottomRight ?? borderRadius,
                borderTopLeftRadius: textBorderRadius?.topLeft ?? (actualFlexDirection === 'column' ? 0 : 0),
                marginTop: actualFlexDirection === 'column' ? gap : 0,
                borderBottomLeftRadius: textBorderRadius?.bottomLeft ?? (actualFlexDirection === 'column' ? borderRadius : 0),
                flex: 1,
                paddingLeft: width * 0.02,
                paddingRight: width * 0.02,
                justifyContent: actualFlexDirection === 'column' ? 'flex-start' : 'center',
                borderTopRightRadius: textBorderRadius?.topRight ?? (actualFlexDirection === 'column' ? 0 : borderRadius),
                borderWidth,
                borderColor: '#E9D274',
                paddingVertical: actualFlexDirection === 'column' ? height * 0.02 : 0,
                backgroundColor: color ? color : '#AD10A3',
                marginLeft: actualFlexDirection === 'row' ? gap : 0,
            }}>
                <Text style={{
                    textAlign: !description ? 'center' : 'left',
                    fontFamily: ryriqiufonasats.runfyrtSedi,
                    color: textColor ? textColor : '#E9D274',
                    fontSize: width * 0.055,
                }}>{title}</Text>
                {description && (
                    <Text style={{   fontSize: width * 0.035,
                        color: '#fff',
                        fontFamily: ryriqiufonasats.runfyrtRel,
                        marginTop: height * 0.01,
                    }}
                        numberOfLines={numberOfLines}
                        ellipsizeMode="tail"
                    >
                        {description}
                    </Text>
                )}
            </View>
        </View>
    );
}
