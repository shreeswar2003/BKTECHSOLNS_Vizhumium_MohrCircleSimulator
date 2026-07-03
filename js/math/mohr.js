console.log("Mohr.js Loaded");

class MohrMath {

    static calculate(sigmaX, sigmaY, tauXY) {

        const center = (sigmaX + sigmaY) / 2;

        const radius = Math.sqrt(
            ((sigmaX - sigmaY) / 2) ** 2 +
            tauXY ** 2
        );

        return {
            center,
            radius,
            sigma1: center + radius,
            sigma2: center - radius
        };

    }

}