import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import createStyles from './styles';
import DotIcon from 'react-native-vector-icons/Octicons';

interface PlanCardProps {
  title?: string;
  price?: string;
  duration?: string;
  services?: string[];
  onUpgrade?: () => void;
  active?: boolean;
  enddate?: string;
  checkPlan?: boolean;
  ErrorMessage?: string
}

const PlanCard: React.FC<PlanCardProps> = ({ title, price, duration, services, onUpgrade, active, enddate, checkPlan, ErrorMessage }) => {

  const styles = createStyles();
  return (
    <View style={[styles.card, active ? styles.activeCard : styles.inactiveCard]}>

      {checkPlan ? <>
        <Text style={[styles.title, active && styles.activeTitle]}>{ErrorMessage}</Text>
      </> :
        <>
          <Text style={[styles.title, active && styles.activeTitle]}>{title}</Text>
          <Text style={styles.servicesTitle}>Price</Text>

          <View style={{ flexDirection: "row" }}>
            <DotIcon name={"dot-fill"} size={18} color={"#000"} />
            <Text style={styles.price}>{price}</Text>
          </View>

          <Text style={styles.servicesTitle}>Duration</Text>

          <View style={{ flexDirection: "row" }}>
            <DotIcon name={"dot-fill"} size={18} color={"#000"} />
            <Text style={styles.duration}>{duration}</Text>
          </View>

          {enddate && <>
            <Text style={styles.servicesTitle}>End Date</Text>

            <View style={{ flexDirection: "row" }}>
              <DotIcon name={"dot-fill"} size={18} color={"#000"} />
              <Text style={styles.duration}>{enddate}</Text>
            </View>
          </>}

          {services && <>
            <Text style={styles.servicesTitle}>Services</Text>
            <View style={{ flexDirection: "row" }}>
              <DotIcon name={"dot-fill"} size={18} color={"#000"} />
              <Text style={styles.serviceItem}>
                {services}
              </Text>
            </View>

          </>}
          {!active && (
            <TouchableOpacity onPress={onUpgrade}>
              <LinearGradient
                colors={['#E08C3F', '#D82F8A']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.upgradeButton}
              >
                <Text style={styles.upgradeButtonText}>Upgrade</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </>

      }


    </View>
  );
};

export default PlanCard;
