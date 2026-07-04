console.log("EngineeringCalculations Loaded");
class EngineeringCalculations {

    static principalStresses(sigmaX, sigmaY, tauXY) {

        const center = (sigmaX + sigmaY) / 2;

        const radius = Math.sqrt(
            ((sigmaX - sigmaY) / 2) ** 2 +
            tauXY ** 2
        );

        return {

            sigma1: center + radius,

            sigma2: center - radius,

            center,

            radius

        };

    }

    static principalAngle(sigmaX, sigmaY, tauXY) {

    const angle2Rad = Math.atan2(
        2 * tauXY,
        sigmaX - sigmaY
    );

    const theta2Deg = angle2Rad * 180 / Math.PI;
    const thetaDeg = theta2Deg / 2;

    return {

        thetaDeg: thetaDeg,     // θ
        theta2Deg: theta2Deg    // 2θ

    };

}

    static maxShear(sigmaX, sigmaY, tauXY) {

        const radius = Math.sqrt(
            ((sigmaX - sigmaY) / 2) ** 2 +
            tauXY * tauXY
        );

        return {

            tauMax: radius

        };

    }

    static stressAtAngle(
    sigmaX,
    sigmaY,
    tauXY,
    thetaDeg
){

    const theta = thetaDeg * Math.PI / 180;

    const sigma =
        (sigmaX + sigmaY)/2 +
        ((sigmaX-sigmaY)/2)*Math.cos(2*theta) +
        tauXY*Math.sin(2*theta);

    const tau =
        -((sigmaX-sigmaY)/2)*Math.sin(2*theta) +
        tauXY*Math.cos(2*theta);

    return {
        sigma,
        tau
    };

}

}