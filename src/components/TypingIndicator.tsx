import React from 'react';
import { View, StyleSheet } from 'react-native';
import TypingAnimation from './TypingAnimation';
import FastImage from 'react-native-fast-image';

interface TypingIndicatorProps {
  remoteTypingStatus: {
    senderId: string;
    receiverId: string;
    typing: string;
  } | null;
  currentUserId: string;
  username?: string;
  avatar?: string;
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  remoteTypingStatus,
  currentUserId,
  username = 'User',
  avatar
}) => {
  // ✅ Only show if remote user is typing
  const shouldShow =
    remoteTypingStatus &&
    remoteTypingStatus.senderId !== currentUserId &&
    remoteTypingStatus.typing === 'typing';

  if (!shouldShow) return null;

  return (
    <View style={styles.container}>
      {/* ✅ Show the OTHER user's avatar (the one who is typing) */}
      {avatar && (
        <FastImage
          source={{
            uri: avatar,
            priority: FastImage.priority.normal,
          }}
          style={styles.avatar}
          resizeMode={FastImage.resizeMode.cover}
        />
      )}
      <View style={styles.bubble}>
        <View style={styles.typingDots}>
          <TypingAnimation offset={0} />
          <TypingAnimation offset={1} />
          <TypingAnimation offset={2} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 8,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 6,
  },
  bubble: {
    backgroundColor: '#f0f0f0',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 42,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  typingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default TypingIndicator;